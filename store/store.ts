import { configureStore } from "@reduxjs/toolkit";

import gameReducer from "./slices/gameSlice";
import helpReducer from "./slices/helpSlice";
import questionReducer from "./slices/questionSlice";

export const store = configureStore({
  reducer: {
    game: gameReducer,
    help: helpReducer,
    question: questionReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
