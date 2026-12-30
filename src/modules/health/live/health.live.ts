import { Effect, Layer } from "effect";
import { HealthService } from "../services/health.service";
import { HealthSchema } from "../schemas/health.schema";

export const HealthServiceLive = Layer.effect(HealthService, Effect.gen(function* () {
    return {
        info: () => Effect.succeed(HealthSchema.make({ status: "ok" }))
    }
}))