import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BACKEND_API } from "../../api";
import showToast, { showError } from "../../utils/showToast";

const authRegisterSlice = createSlice({
  name: "register",
  initialState: { data: {}, registered: false },
  reducers: {
    add(state, action) {
      // console.log(state);
      state.data = { ...state.data, ...action.payload };
    },
    setRegistered(state, action) {
      state.registered = action.payload;
    },
    reset(state) {
      Object.assign(state,{ data: {}, registered: false });
    },

  },
});

export function registerRecruiter(descFile) {
  return async function fetchProductThunk(dispatch, getState) {
    // console.log(getState().companyRegister.data);
    showToast({
      type: "loading",
      msg: "Company Registration in progress.",
    });
    try {
      let res;
      if (descFile) {
        const formData = new FormData();
        const companyData = getState().companyRegister.data;
        // console.log(companyData);
        for (let [k, v] of Object.entries(companyData)) {
          formData.append(k, v);
        }
        formData.append("companyDescFile", descFile);

        res = await axios.post(`${BACKEND_API}/company/register/`, formData, {
          headers: {
            "Content-Type": "application/json",
            Accept: "multipart/form-data",
          },
        });
      } else {
        res = await axios.post(
          `${BACKEND_API}/company/register/`,
          {
            ...getState().companyRegister.data,
          },
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );
      }

      showToast({
        msg: "Registered Successfully",
        type: "success",
      });
      await dispatch(setRegistered(true));
      dispatch(reset());
    } catch (err) {
      // showToast({
      //   msg: "Something went wrong !!",
      //   type: "error",
      // });
      // // console.log(err);
      showError(err);
    }
  };
}

export const { add, setRegistered, reset } = authRegisterSlice.actions;
export default authRegisterSlice.reducer;
