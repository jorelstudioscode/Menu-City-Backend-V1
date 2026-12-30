import { Layer } from "effect";
import { HealthServiceLive } from "../live/health.live";

export const HealthLayer = Layer.mergeAll(HealthServiceLive);
