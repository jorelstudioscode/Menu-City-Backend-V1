import { Effect } from "effect";
import { HttpResponse } from "../../../share/utils/server.util";
import { HomeIndexService } from "../services/home-index.service";

export const homeIndexCtrl = Effect.gen(function* () {
  const res = yield* HttpResponse;
  const home = yield* HomeIndexService;

  const data = yield* home.get();
  return res.json(data);
});
