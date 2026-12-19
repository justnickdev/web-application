import axios from "axios";

const VITE_API_URL = import.meta.env.VITE_API_URL;
const url = VITE_API_URL ? `${VITE_API_URL}/ask` : "/api/ask";

export async function askAI(message: string, moves: string[]) {
  return await axios.post<{ answer: string }>(url, {
    message: message,
    context: moves,
  });
}
