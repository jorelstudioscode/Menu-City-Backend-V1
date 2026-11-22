import { Context, Effect } from "effect";
import { HomeIndex } from "../types/home-index.type";

export class HomeIndexService extends Context.Service<
  HomeIndexService,
  {
    readonly get: () => Effect.Effect<HomeIndex>;
  }
>()("HomeIndexService") {}
