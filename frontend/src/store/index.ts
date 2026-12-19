import { configureStore } from "@reduxjs/toolkit";
import setMoves from "./movesSlice";

export const store = configureStore({
  reducer: {
    moves: setMoves,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
