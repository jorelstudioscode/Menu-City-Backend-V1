import cors from "cors";
import { Effect, Schema } from "effect";
import express, { Request, Response } from "express";
import { toHandler } from "./share/handler.util";
import { homePromoIndexCtrl } from "./modules/home/home-promo.controller";

const app = express();

app.use(cors());

app.get("/", toHandler(homePromoIndexCtrl));

app.get("/promo", (_, res) => res.json({ status: "ok" }));

export default app;
