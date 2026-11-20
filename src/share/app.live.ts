import { Layer } from "effect";
import { HomePromoLayer } from "../modules/home/home-promo.layer";

export const AppLayer = Layer.mergeAll(HomePromoLayer);
