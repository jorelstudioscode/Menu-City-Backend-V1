import { Schema, Struct } from "effect";

export const HomePromoSchema = Schema.Struct({
  id: Schema.Finite,
  name: Schema.String,
  coverUrl: Schema.String,
  category: Schema.String,
  content: Schema.String,
});

export const HomePromoItemSchema = HomePromoSchema.mapFields(
  Struct.omit(["content"]),
);

export const HomePromoListSchema = Schema.Array(HomePromoSchema);

export const HomePromoItemListSchema = Schema.Array(HomePromoItemSchema);
