import { Effect, Layer } from "effect";
import { HealthSchema } from "../schemas/health.schema";
import { HealthService } from "../services/health.service";

export const HealthServiceLive = Layer.effect(
	HealthService,
	Effect.gen(function* () {
		return {
			info: () => Effect.succeed(HealthSchema.make({ status: "ok" })),
		};
	}),
);
