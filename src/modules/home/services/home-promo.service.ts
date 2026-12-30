import { Context, type Effect } from "effect";
import type { HomePromoItemList } from "../types/home-promo.type";

export class HomePromoService extends Context.Service<
	HomePromoService,
	{
		readonly getAll: () => Effect.Effect<HomePromoItemList>;
	}
>()("HomePromoService") {}
