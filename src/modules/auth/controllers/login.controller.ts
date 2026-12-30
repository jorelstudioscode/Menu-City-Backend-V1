import { Effect, Result, Schema, SchemaIssue } from "effect";
import { HttpRequest, HttpResponse } from "../../../share/utils/server.util";
import { LoginSchema } from "../schemas/login.schema";
import { ErrorTransformerService } from "../../../share/services/error-transformer.service";

export const loginCtrl = Effect.gen(function* () {
    const request = yield* HttpRequest
    const response = yield* HttpResponse
    const errorTransformer = yield* ErrorTransformerService

    const body = Schema.decodeUnknownResult(LoginSchema)(request.body, { errors: "all" })

    if (!body) {
        response.status(400).json({ error: 'El body es requerido ' })
    }

    if (Result.isFailure(body)) {
        const validations = yield* errorTransformer.toErrors(body.failure.issue)
        response.status(400).json({
            validations
        })
        return
    }

    response.json(request.body)
})