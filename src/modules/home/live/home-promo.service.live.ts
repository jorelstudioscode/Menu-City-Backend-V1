import { Effect, Layer } from "effect";
import { HomePromoService } from "../services/home-promo.service";
import {
  HomePromoItemListSchema,
  HomePromoItemSchema,
} from "../schemas/home-promo.schema";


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
            HomePromoItemSchema.make({
              id: 2,
              name: "Pasta cremosa",
              category: "Pastas",
              coverUrl: "https://ik.imagekit.io/kvr0cc6tpc/menucity/Pasta%20cremosa%20con%20camarones%20y%20microgreens.png?updatedAt=1795360334382"
            }),
            HomePromoItemSchema.make({
              id: 3,
              name: "Rissto",
              category: "Pastas",
              coverUrl: "https://ik.imagekit.io/kvr0cc6tpc/menucity/Risotto%20gourmet%20con%20hongos%20y%20espa%CC%81rragos.png?updatedAt=1795360334701"
            }),
            HomePromoItemSchema.make({
              id: 4,
              name: "Mole",
              category: "Mexicana",
              coverUrl: "https://ik.imagekit.io/kvr0cc6tpc/menucity/Pollo%20en%20mole%20con%20arroz%20y%20flores.png"
            })
          ]);
        }),
    };
  }),
);
