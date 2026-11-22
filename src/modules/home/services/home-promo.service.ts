import { Context, Effect } from "effect";
import { HomePromoItemList } from "../types/home-promo.type";

export class HomePromoService extends Context.Service<
  HomePromoService,
  {
    readonly getAll: () => Effect.Effect<HomePromoItemList>;
  }
>()("HomePromoService") {}
