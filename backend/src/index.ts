import express from "express";
import { askAI } from "./ai/index.js";
import { PORT } from "./env.js";

const app = express();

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

app.listen(PORT, () => {
  console.log("listening to port", PORT);
});
