import { Effect, Layer } from "effect";
import { HomeIndexService } from "../services/home-index.service";
import { HomeIndexSchema } from "../schemas/home-index.schema";

export const HomeIndexServiceLive = Layer.effect(
  HomeIndexService,
  Effect.gen(function* () {
    return {
      get: () =>
        Effect.gen(function* () {
          return HomeIndexSchema.make({ status: "ok" });
        }),
    };
  }),
);
