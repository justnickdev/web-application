import { GoogleGenAI } from "@google/genai";
import { GEMINI_API_KEY } from "../env.js";

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

function buildRules(moves: string[]) {
  const len = moves.length;
  const half = (len - 1) / 2;

  return moves.map((move, i) => ({
    move,
    beats: Array.from({ length: half }, (_, k) => moves[(i + 1 + k) % len]),
    loses: Array.from({ length: half }, (_, k) => moves[(i - 1 - k + len) % len]),
  }));
}

export async function askAI(message: string, moves: string[]) {
  const rules = buildRules(moves);

  const response = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: message,
    system_instruction: `
    You are a helper bot in a Rock-Paper-Scissors-like game with ${moves.length} moves.
    Answer only using the rules below. Never invent moves or rules.
    If the question if unrelated to the game, politely say you can only help with the game.
    Be brief.

    Current moves (in order): ${moves.join(", ")}

    Rules (JSON):
    ${JSON.stringify(rules, null, 2)}
    `,
  });

  return response.output_text;
}
