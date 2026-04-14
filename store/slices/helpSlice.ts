import { createSlice } from "@reduxjs/toolkit";

interface HelpState {
  isFiftyUsed: boolean;
  isPhoneUsed: boolean;
  isAudienceUsed: boolean;
  isChangeUsed: boolean;
}

const initialState: HelpState = {
  isFiftyUsed: false,
  isPhoneUsed: false,
  isAudienceUsed: false,
  isChangeUsed: false,
};

const helpSlice = createSlice({
  name: "help",
  initialState,
  reducers: {
    fiftyFifty: (state) => {
      state.isFiftyUsed = true;
    },
    phoneCall: (state) => {
      state.isPhoneUsed = true;
    },
    audience: (state) => {
      state.isAudienceUsed = true;
    },
    changeQuestion: (state) => {
      state.isChangeUsed = true;
    },
    resetHelp: () => initialState,
  },
});

export const { fiftyFifty, phoneCall, audience, changeQuestion, resetHelp } =
  helpSlice.actions;

export default helpSlice.reducer;
