import { Schema } from "effect";
import { HomePromoListSchema, HomePromoSchema } from "./home-promo.schema";

export type HomoPromo = typeof HomePromoSchema.Type;

export type HomePromoList = typeof HomePromoListSchema.Type;
