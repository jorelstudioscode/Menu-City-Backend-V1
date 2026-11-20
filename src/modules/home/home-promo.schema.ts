import { Schema } from "effect";

export const HomePromoSchema = Schema.Struct({
  id: Schema.Finite,
  name: Schema.String,
});

export const HomePromoListSchema = Schema.Array(HomePromoSchema);
