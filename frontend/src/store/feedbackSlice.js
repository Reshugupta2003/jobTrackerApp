import { createSlice } from "@reduxjs/toolkit";

const feedbackSlice = createSlice({
  name: "feedback",
  initialState: {
    submissions: [],
  },
  reducers: {
    submitFeedback: (state, action) => {
      state.submissions.push(action.payload);
    },
  },
});

export const { submitFeedback } = feedbackSlice.actions;
export default feedbackSlice.reducer;
