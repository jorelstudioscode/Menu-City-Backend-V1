import { Layer } from "effect";
import { HealthLayer } from "../../modules/health/layers/health.layer";
import { HomeLayer } from "../../modules/home/layers/home.layer";
import { ErrorTransformerLayer } from "./error-transformer.layer";
import { PgLive } from "./pg.live";

export const AppLayer = Layer.mergeAll(
	HomeLayer,
	HealthLayer,
	ErrorTransformerLayer,
).pipe(Layer.provideMerge(PgLive));
