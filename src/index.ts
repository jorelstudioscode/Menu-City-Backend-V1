import express from "express";
import { Effect } from "effect";

const app = express();

app.get("/", (_req, res) => {
  res.send("Hello from Kiro");
});

app.get("/api/users/:id", (_req, res) => {
  res.json({ id: _req.params.id });
});

app.get("/api/posts/:postId/comments/:commentId", (_req, res) => {
  res.json({ postId: _req.params.postId, commentId: _req.params.commentId });
});

export default app;
