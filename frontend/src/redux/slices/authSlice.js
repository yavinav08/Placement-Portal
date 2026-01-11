import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BACKEND_API } from "../../api";
import { BASEURL } from "../../constant";

import showToast, { showError } from "../../utils/showToast";

const initialState = {
  status: false,
  authData: null,
  error: null,
  loading: false,
};

export function getProfile(token = null) {
  return async function fetchProductThunk(dispatch, getState) {
    dispatch(setLoading(true));

    try {
      const res = await axios.get(`${BACKEND_API}/auth/profile/`, {
        headers: {
          auth_token: token || getState().authData.setAuthToken,
          "Content-Type": "application/json",
          Accept: "application/json",
          "Cache-Control": "no-cache",
        },
        withCredentials: true,
      });
      const { data, role } = res.data;
      dispatch(setAuthdata({ ...data, role }));
      dispatch(setLoading(false));
    } catch (err) {
      console.log(err);
      dispatch(
        setError(
          err?.response?.data?.message || err.message || "Something went wrong"
        )
      );
      dispatch(setLoading(false));
    }
  };
}

export function logout() {
  return async function fetchProductThunk(dispatch, getState) {
    dispatch(setLoading(true));
    try {
      const res = await axios.get(`${BACKEND_API}/auth/logout/`, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        withCredentials: true,
      });
      dispatch(clearAuthData());
      dispatch(setLoading(false));
      window.location = BASEURL + "/auth";
      showToast({
        type: "success",
        msg: "Logged out!",
      });
    } catch (err) {
      console.log(err);
      dispatch(
        setError(
          err?.response?.data?.message || err.message || "Something went wrong"
        )
      );
      dispatch(setLoading(false));
    }
  };
}

export function loginRecruiter(data) {
  return async function fetchProductThunk(dispatch, getState) {
    dispatch(setLoading(true));

    try {
      const res = await axios.post(`${BACKEND_API}/auth/company/login/`, data, {
        withCredentials: true,
      });
      const token = res.data.token;
      dispatch(getProfile(token));
      showToast({
        msg: "Logged In Successfully",
        type: "success",
      });
    } catch (err) {
      // showToast({
      //   msg: err?.response?.data?.message || "Something went wrong !!",
      //   type: "error",
      // });
      // console.log(err);
      showError(err);
      dispatch(setError(err?.response?.data?.msg || "Something went wrong"));
      dispatch(setLoading(false));
    }
  };
}

const authSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setAuthToken(state, action) {
      state.token = action.payload;
    },
    setAuthdata(state, action) {
      state.authData = { ...state.authData, ...action.payload };
    },
    clearAuthData(state) {
      state.authData = null;
    },
    addJob(state, action) {
      state.authData.jobs_applied.push(action.payload);
      state.authData.preference_list.push(action.payload.job);
    },
    removeJob(state, action) {
      state.authData.jobs_applied = state.authData?.jobs_applied.filter(
        (id) => id.job !== action.payload
      );
      state.authData.preference_list = state.authData.preference_list.filter(
        (id) => id !== action.payload
      );
    },
    updatePreferenceList(state, action) {
      state.authData.preference_list = action.payload;
    },
    setCVData(state, action) {
      if (state.authData) {
        state.authData.cv = {
          ...state.authData.cv,
          ...action.payload,
        };
      }
    },
  },
  extraReducers: (builder) => {},
});

export const {
  setLoading,
  setError,
  setAuthToken,
  setAuthdata,
  addJob,
  removeJob,
  updatePreferenceList,
  clearAuthData,
  setCVData,
} = authSlice.actions;

export default authSlice.reducer;
