import cors from "cors";
import { Schema } from "effect";
import express from "express";

const app = express();

app.use(cors());

const PersonSchema = Schema.Struct({
  name: Schema.String,
  category: Schema.String,
  age: Schema.optionalKey(Schema.NullishOr(Schema.String)),
});

type Person = Schema.Schema.Type<typeof PersonSchema>;

const personone = PersonSchema.make({
  name: "kale",
  category: "info",
});

app.get("/", (_req, res) => {
  res.json(personone);
});

app.get("/api/users/:id", (_req, res) => {
  res.json({ id: _req.params.id });
});

app.get("/api/posts/:postId/comments/:commentId", (_req, res) => {
  res.json({ postId: _req.params.postId, commentId: _req.params.commentId });
});

export default app;
