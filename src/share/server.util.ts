import { Context } from "effect";
import type { Request, Response } from "express";

export class HttpRequest extends Context.Service<HttpRequest, Request>()(
  "HttpRequest",
) {}

export class HttpResponse extends Context.Service<HttpResponse, Response>()(
  "HttpResponse",
) {}
