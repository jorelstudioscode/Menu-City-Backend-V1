import { Context } from "effect";

export class HttpRequest extends Context.Service<HttpRequest, Request>()(
  "HttpRequest",
) {}

export class HttpResponse extends Context.Service<HttpResponse, Response>()(
  "HttpResponse",
) {}
