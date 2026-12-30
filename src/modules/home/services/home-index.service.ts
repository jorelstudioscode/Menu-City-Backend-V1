import { Context, type Effect } from "effect";
import type { HomeIndex } from "../types/home-index.type";

export class HomeIndexService extends Context.Service<
	HomeIndexService,
	{
		readonly get: () => Effect.Effect<HomeIndex>;
	}
>()("HomeIndexService") {}
