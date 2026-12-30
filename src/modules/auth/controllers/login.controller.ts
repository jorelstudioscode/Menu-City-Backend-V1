import { Config, Effect, Result, Schema } from "effect";
import { ErrorTransformerService } from "../../../share/services/error-transformer.service";
import { HttpRequest, HttpResponse } from "../../../share/utils/server.util";
import { LoginSchema } from "../schemas/login.schema";
import { SqlClient } from "effect/sql";



export const loginCtrl = Effect.gen(function* () {
	const request = yield* HttpRequest;
	const response = yield* HttpResponse;
	const errorTransformer = yield* ErrorTransformerService;
	const sql = yield* SqlClient.SqlClient;

	const body = Schema.decodeUnknownResult(LoginSchema)(request.body, {
		errors: "all",
	});

	if (!body) {
		response.status(400).json({ error: "El body es requerido " });
		return
	}

	if (Result.isFailure(body)) {
		const validations = yield* errorTransformer.toErrors(body.failure.issue);
		response.status(400).json({
			validations,
		});
		return;
	}

	const rows = yield* sql<{ now: Date }>`select now()`
	const now = rows[0]?.now
	console.log('desde base', now, 'data')

	response.json({ ...body.success, now });
});
