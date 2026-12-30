import { Layer } from "effect";
import { HomeLayer } from "../../modules/home/layers/home.layer";
import { HealthLayer } from "../../modules/health/layers/health.layer";
import { ErrorTransformerLayer } from "./error-transformer.layer";

export const AppLayer = Layer.mergeAll(HomeLayer, HealthLayer, ErrorTransformerLayer);
