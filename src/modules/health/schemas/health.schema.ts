import { Schema } from "effect";

export const HealthSchema = Schema.Struct({
	status: Schema.Literal("ok"),
});
