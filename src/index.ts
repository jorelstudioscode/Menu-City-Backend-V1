import express from "express";
import cors from "cors";
import { toHandler } from "./share/utils/handler.util";
import { homePromoIndexCtrl } from "./modules/home/controllers/home-promo.controller";
import { homeIndexCtrl } from "./modules/home/controllers/home-index.controller";
import { healthIndexCtrl } from "./modules/health/controllers/health.controller";
import { loginCtrl } from "./modules/auth/controllers/login.controller";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", toHandler(homeIndexCtrl));

app.get("/health", toHandler(healthIndexCtrl))

app.get("/promos", toHandler(homePromoIndexCtrl));

app.post("/login", toHandler(loginCtrl))

export default app;
