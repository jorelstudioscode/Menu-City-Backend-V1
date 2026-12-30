import { Effect, Layer } from "effect";
import { HomeIndexSchema } from "../schemas/home-index.schema";
import { HomeIndexService } from "../services/home-index.service";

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
