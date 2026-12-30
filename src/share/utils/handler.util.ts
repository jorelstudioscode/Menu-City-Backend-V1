import { Cause, Effect, Exit, ManagedRuntime } from "effect";
import { NextFunction, Request, Response } from "express";
import { HttpRequest, HttpResponse } from "./server.util";
import { ErrorHandler } from "../types/servet.type";
import { AppLayer } from "../layers/app.live";

const runtime = ManagedRuntime.make(AppLayer);

const statusByTag: Record<string, number> = {
  NotFound: 404,
  ValidationError: 400,
  TimeoutError: 504,
};

const makeToHandler =
  <R, ER>(
    runtime: ManagedRuntime.ManagedRuntime<R, ER>,
    onError?: ErrorHandler,
  ) =>
    <E>(ctrl: Effect.Effect<void, E, R | HttpRequest | HttpResponse>) =>
      async (req: Request, res: Response, next: NextFunction) => {
        const program = ctrl.pipe(
          Effect.timeout("5 seconds"),
          Effect.provideService(HttpRequest, req),
          Effect.provideService(HttpResponse, res),
        );

        const exit = await runtime.runPromiseExit(program);
        if (Exit.isSuccess(exit)) return;

        const error = Cause.squash(exit.cause);
        if (onError) onError(error, { req, res, next });
        else next(error);
      };

const onError: ErrorHandler = (error, { res }) => {
  const e = error as { _tag?: string; message?: string };
  const status = (e._tag && statusByTag[e._tag]) || 500;

  if (status === 500) console.error(error);
  if (!res.headersSent) {
    res.status(status).json({
      error: e._tag ?? "InternalError",
      message: status === 500 ? "Error interno" : e.message,
    });
  }
};

export const toHandler = makeToHandler(runtime, onError);
