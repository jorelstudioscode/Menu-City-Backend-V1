import {
  HomePromoListSchema,
  HomePromoSchema,
} from "../schemas/home-promo.schema";

export type HomoPromo = typeof HomePromoSchema.Type;

export type HomePromoList = typeof HomePromoListSchema.Type;
