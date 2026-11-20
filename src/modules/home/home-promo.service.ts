import { Context, Effect } from "effect";
import { HomePromoList } from "./home-promo.type";

export class HomePromoService extends Context.Service<
  HomePromoService,
  {
    readonly getAll: () => Effect.Effect<HomePromoList>;
  }
>()("HomePromoService") {}
