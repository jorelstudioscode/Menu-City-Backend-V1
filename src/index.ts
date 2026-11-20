import cors from "cors";
import express from "express";

const app = express();

app.use(cors());

app.get("/", (_req, res) => {
  res.json({ data: "kal " });
});

app.get("/api/users/:id", (_req, res) => {
  res.json({ id: _req.params.id });
});

app.get("/api/posts/:postId/comments/:commentId", (_req, res) => {
  res.json({ postId: _req.params.postId, commentId: _req.params.commentId });
});

export default app;
