import type {
	HomePromoItemListSchema,
	HomePromoItemSchema,
	HomePromoListSchema,
	HomePromoSchema,
} from "../schemas/home-promo.schema";

export type HomoPromo = typeof HomePromoSchema.Type;

export type HomePromoItem = typeof HomePromoItemSchema.Type;

export type HomePromoList = typeof HomePromoListSchema.Type;

export type HomePromoItemList = typeof HomePromoItemListSchema.Type;
