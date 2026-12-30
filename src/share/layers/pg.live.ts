import { PgClient } from "@effect/sql-pg";
import { Config } from "effect";

export const PgLive = PgClient.layerConfig({
    url: Config.Redacted("DATABASE_URL"),
    maxConnections: Config.succeed(10)
})