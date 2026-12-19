import axios from "axios";

export async function askAI(message: string, moves: string[]) {
  return await axios.post<{ answer: string }>("/api/ask", {
    message: message,
    context: moves,
  });
}
