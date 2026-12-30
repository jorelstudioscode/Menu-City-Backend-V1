import express from "express";
import cors from "cors";
import { toHandler } from "./share/handler.util";
import { homePromoIndexCtrl } from "./modules/home/controllers/home-promo.controller";
import { homeIndexCtrl } from "./modules/home/controllers/home-index.controller";
import { healthIndexCtrl } from "./modules/health/controllers/health.controller";

const app = express();

app.use(cors());

app.get("/", toHandler(homeIndexCtrl));

app.get("/health", toHandler(healthIndexCtrl))

app.get("/promos", toHandler(homePromoIndexCtrl));

export default app;
