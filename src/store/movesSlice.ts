import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: string[] = ["Rock", "Paper", "Scissors"];

const movesSlice = createSlice({
  name: "moves",
  initialState,
  reducers: {
    setMoves: (state, action: PayloadAction<string[]>) => (state = action.payload),
  },
});

export const { setMoves } = movesSlice.actions;
export default movesSlice.reducer;
