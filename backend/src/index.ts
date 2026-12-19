import express from "express";
import { askAI } from "./ai/index.js";
import { FRONTEND_URL, PORT } from "./env.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: FRONTEND_URL,
  }),
);

app.use(express.json());

app.get("/", (_, res) => {
  res.send("Hello, World!");
});

app.post("/ask", async (req, res) => {
  if (req.body.message === undefined || req.body.context === undefined) {
    res.status(400).send("You sent data wrong");
    return;
  }

  if (!Array.isArray(req.body.context)) {
    res.status(400).send("'context' has to be array");
    return;
  }

  const response = await askAI(req.body.message, req.body.context);

  res.json({ answer: response });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("listening to port", PORT);
});
