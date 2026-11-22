import { Layer } from "effect";
import { HomeLayer } from "../modules/home/layers/home.layer";

export const AppLayer = Layer.mergeAll(HomeLayer);
