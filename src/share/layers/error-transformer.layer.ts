import { Layer } from "effect";
import { ErrorTransformerServiceLive } from "../live/error-transformer.live";

export const ErrorTransformerLayer = Layer.mergeAll(
	ErrorTransformerServiceLive,
);
