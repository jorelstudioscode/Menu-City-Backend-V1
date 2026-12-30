import { Effect } from "effect";
import { HttpResponse } from "../../../share/utils/server.util";
import { HomePromoService } from "../services/home-promo.service";

export const homePromoIndexCtrl = Effect.gen(function* () {
  const res = yield* HttpResponse;
  const home = yield* HomePromoService;

  const all = yield* home.getAll();
  res.json(all);
});
