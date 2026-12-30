import { Layer } from "effect";
import { HomeIndexServiceLive } from "../live/home-index.service.live";
import { HomePromotionServiceLive } from "../live/home-promo.service.live";

export const HomeLayer = Layer.mergeAll(
	HomePromotionServiceLive,
	HomeIndexServiceLive,
);
