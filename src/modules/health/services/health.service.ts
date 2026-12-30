import { Context, Effect } from "effect";
import { Health } from "../types/health.types";

export class HealthService extends Context.Service<HealthService, {
    readonly info: () => Effect.Effect<Health>
}>()("HealthService") { }