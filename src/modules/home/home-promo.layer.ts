import { Layer, ManagedRuntime } from "effect";
import { HomePromotionServiceLive } from "./home-promo.live";

export const HomePromoLayer = Layer.mergeAll(HomePromotionServiceLive);
