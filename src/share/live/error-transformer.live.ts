import { Effect, Layer, Record, SchemaIssue } from "effect";
import { ErrorTransformerService } from "../services/error-transformer.service";

export const ErrorTransformerServiceLive = Layer.effect(ErrorTransformerService, Effect.gen(function* () {
    return {
        toErrors: (issues) => Effect.succeed(
            Record
                .fromIterableWith(SchemaIssue.makeFormatterStandardSchemaV1()(issues).issues, ({ path, message }) => {
                    const first = path?.[0]
                    const key = typeof first === "object" ? first.key : first
                    return [String(key ?? "body"), message]
                })
        )
    }
}))