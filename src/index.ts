import cors from "cors";
import express from "express";
import { loginCtrl } from "./modules/auth/controllers/login.controller";
import { healthIndexCtrl } from "./modules/health/controllers/health.controller";
import { homeIndexCtrl } from "./modules/home/controllers/home-index.controller";
import { homePromoIndexCtrl } from "./modules/home/controllers/home-promo.controller";
import { toHandler } from "./share/utils/handler.util";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", toHandler(homeIndexCtrl));

app.get("/health", toHandler(healthIndexCtrl));

app.get("/promos", toHandler(homePromoIndexCtrl));

app.post("/login", toHandler(loginCtrl));

export default app;
