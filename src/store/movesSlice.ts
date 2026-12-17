import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface MoveObject {
  id: number;
  text: string;
}

const initialState: MoveObject[] = [
  { id: 0, text: "Rock" },
  { id: 1, text: "Paper" },
  { id: 2, text: "Scissors" },
];

const movesSlice = createSlice({
  name: "moves",
  initialState,
  reducers: {
    reorderMoves: (state, action: PayloadAction<{ from: number; to: number }>) => {
      const { from, to } = action.payload;

      if (from === to) return;

      const [moved] = state.splice(from, 1);
      state.splice(to, 0, moved);
    },
  },
});

export const { reorderMoves } = movesSlice.actions;
export default movesSlice.reducer;
