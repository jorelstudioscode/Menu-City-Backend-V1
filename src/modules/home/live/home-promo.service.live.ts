import { Effect, Layer } from "effect";
import { HomePromoService } from "../services/home-promo.service";
import {
  HomePromoListSchema,
  HomePromoSchema,
} from "../schemas/home-promo.schema";

//https://ik.imagekit.io/kvr0cc6tpc/menucity/Salmo%CC%81n%20gourmet%20con%20espa%CC%81rragos%20y%20flores%20comestibles.png

export const HomePromotionServiceLive = Layer.effect(
  HomePromoService,
  Effect.gen(function* () {
    return {
      getAll: () =>
        Effect.gen(function* () {
          return HomePromoListSchema.make([
            HomePromoSchema.make({ id: 1, name: "Nuevo" }),
            HomePromoSchema.make({ id: 1, name: "Two" }),
          ]);
        }),
    };
  }),
);
