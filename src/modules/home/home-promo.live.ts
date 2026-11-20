import { Effect, Layer } from "effect";
import { HomePromoService } from "./home-promo.service";
import { HomePromoListSchema, HomePromoSchema } from "./home-promo.schema";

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
