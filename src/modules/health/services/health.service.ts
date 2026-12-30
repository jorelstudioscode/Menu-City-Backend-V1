import { Context, type Effect } from "effect";
import type { Health } from "../types/health.types";

export class HealthService extends Context.Service<
	HealthService,
	{
		readonly info: () => Effect.Effect<Health>;
	}
>()("HealthService") {}
