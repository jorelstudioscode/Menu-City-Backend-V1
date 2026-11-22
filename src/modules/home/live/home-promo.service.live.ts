import { Effect, Layer } from "effect";
import { HomePromoService } from "../services/home-promo.service";
import {
  HomePromoItemListSchema,
  HomePromoItemSchema,
} from "../schemas/home-promo.schema";

//https://ik.imagekit.io/kvr0cc6tpc/menucity/Salmo%CC%81n%20gourmet%20con%20espa%CC%81rragos%20y%20flores%20comestibles.png

export const HomePromotionServiceLive = Layer.effect(
  HomePromoService,
  Effect.gen(function* () {
    return {
      getAll: () =>
        Effect.gen(function* () {
          return HomePromoItemListSchema.make([
            HomePromoItemSchema.make({
              id: 1,
              name: "Salmon",
              category: "Pescados",
              coverUrl:
                "https://ik.imagekit.io/kvr0cc6tpc/menucity/Salmo%CC%81n%20gourmet%20con%20espa%CC%81rragos%20y%20flores%20comestibles.png",
            }),
          ]);
        }),
    };
  }),
);
