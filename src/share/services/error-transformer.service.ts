import { Context, Effect, SchemaIssue } from "effect";

export class ErrorTransformerService extends Context.Service<ErrorTransformerService, {
    readonly toErrors: (issues: SchemaIssue.Issue) => Effect.Effect<Record<string, string>>
}>()("ErrorTransformerService") { }