import { Effect } from "effect";
import { HttpResponse } from "../../../share/utils/server.util";
import { HealthService } from "../services/health.service";

export const healthIndexCtrl = Effect.gen(function* () {
    const response = yield* HttpResponse
    const service = yield* HealthService

    const data = yield* service.info()
    return response.json(data)
})