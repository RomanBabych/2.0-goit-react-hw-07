import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "filters",
  initialState: {
    value: "",
  },
  reducers: {
    changeTextFilter(state, action) {
      state.value = action.payload;
    },
  },
});

export const { changeTextFilter } = slice.actions;

export const selectTextFilter = (state) => state.filters.value;

export default slice.reducer;
