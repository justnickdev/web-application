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
    setMoves: (state, action: PayloadAction<MoveObject[]>) => (state = action.payload),
  },
});

export const { setMoves } = movesSlice.actions;
export default movesSlice.reducer;
