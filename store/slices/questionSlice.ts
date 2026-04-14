import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Question {
  id: number;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  difficulty: string;
}

interface QuestionState {
  items: Question[];
  currentIndex: number;
  loading: boolean;
  error: string | null;
}

const initialState: QuestionState = {
  items: [],
  currentIndex: 0,
  loading: false,
  error: null,
};

const questionSlice = createSlice({
  name: "question",
  initialState,
  reducers: {
    setQuestions: (state, action: PayloadAction<Question[]>) => {
      state.items = action.payload;
    },
    nextQuestion: (state) => {
      if (state.currentIndex < state.items.length - 1) {
        state.currentIndex += 1;
      }
    },
    resetQuestion: (state) => {
      state.currentIndex = 0;
      state.items = [];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setQuestions,
  nextQuestion,
  resetQuestion,
  setLoading,
  setError,
} = questionSlice.actions;

export default questionSlice.reducer;
