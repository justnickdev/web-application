import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { generate as generateWord } from "random-words";

export interface MoveObject {
  id: number;
  text: string;
}

let id = 0;

function getId() {
  return id++;
}

const initialState: MoveObject[] = [
  { id: getId(), text: "Paper" },
  { id: getId(), text: "Rock" },
  { id: getId(), text: "Scissors" },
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
    renameMove: (state, action: PayloadAction<{ index: number; newName: string }>) => {
      const { index, newName } = action.payload;

      if (index >= state.length || index < 0) {
        return;
      }

      state[index].text = newName;
    },
    addMove: (state) => {
      state.push({ id: getId(), text: generateWord() as string });
    },
    deleteMove: (state, action: PayloadAction<{ index: number }>) => {
      const { index } = action.payload;

      if (index >= state.length || index < 0) {
        return;
      }

      state.splice(index, 1);
    },
  },
});

export const { reorderMoves, renameMove, addMove, deleteMove } = movesSlice.actions;
export default movesSlice.reducer;
