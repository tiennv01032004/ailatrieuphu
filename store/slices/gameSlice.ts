import { createSlice } from "@reduxjs/toolkit";

const gameSlice = createSlice({
  name: "game",
  initialState: {
    currentLevel: 0,
  },
  reducers: {
    nextLevel: (state) => {
      if (state.currentLevel < 14) {
        state.currentLevel += 1;
      }
    },
    resetGame: (state) => {
      state.currentLevel = 0;
    },
  },
});

export const { nextLevel, resetGame } = gameSlice.actions;
export default gameSlice.reducer;
