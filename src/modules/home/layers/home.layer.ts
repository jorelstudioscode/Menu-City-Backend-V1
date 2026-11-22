import { Layer } from "effect";
import { HomePromotionServiceLive } from "../live/home-promo.service.live";
import { HomeIndexServiceLive } from "../live/home-index.service.live";

export const HomeLayer = Layer.mergeAll(
  HomePromotionServiceLive,
  HomeIndexServiceLive,
);
