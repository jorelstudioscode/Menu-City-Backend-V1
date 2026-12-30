import { Config, Effect, Result, Schema } from "effect";
import { ErrorTransformerService } from "../../../share/services/error-transformer.service";
import { HttpRequest, HttpResponse } from "../../../share/utils/server.util";
import { LoginSchema } from "../schemas/login.schema";


const AppConfig = Config.all({
	databaseUrl: Config.NonEmptyString("DATABASE_URL")
})

export const loginCtrl = Effect.gen(function* () {
	const request = yield* HttpRequest;
	const response = yield* HttpResponse;
	const errorTransformer = yield* ErrorTransformerService;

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

	const { databaseUrl } = yield* AppConfig

	console.log(databaseUrl)
	response.json({ ...body.success, databaseUrl });
});
