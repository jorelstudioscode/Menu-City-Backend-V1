import { Schema } from "effect";

export const HomeIndexSchema = Schema.Struct({
  status: Schema.Literal("ok"),
});
