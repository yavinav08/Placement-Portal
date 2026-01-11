import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  studProfSave: false,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    setStudProfSaveOpen: (state, action) => {
      state.studProfSave = action.payload;
    }
  },
});

export default modalSlice.reducer;
export const { setStudProfSaveOpen } = modalSlice.actions;
