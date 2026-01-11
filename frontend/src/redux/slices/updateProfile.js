import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BACKEND_API } from "../../api";
import showToast, { showError } from "../../utils/showToast";
import { setAuthdata } from "./authSlice";

const initialState = {
  error: null,
  updated: false,
};

export function updateProfile(updatedData) {
  return async function fetchProductThunk(dispatch, getState) {
    try {
      const res = await axios.put(
        `${BACKEND_API}/student/profile`,
        updatedData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      // console.log(res);
      dispatch(setUpdated(true));
      dispatch(setAuthdata(res.data.data));
      showToast({ msg: "Successfully saved!", type: "success" });
    } catch (err) {
      showError(err);
    }
  };
}

const updateProfileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setUpdated(state, action) {
      state.updated = action.updated;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { add, setError, setUpdated } = updateProfileSlice.actions;
export default updateProfileSlice.reducer;
