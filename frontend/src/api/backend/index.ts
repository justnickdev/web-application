import axios from "axios";

const url = import.meta.env.VITE_API_URL || "";

export async function askAI(message: string, moves: string[]) {
  return await axios.post<{ answer: string }>(`${url}/ask`, {
    message: message,
    context: moves,
  });
}
