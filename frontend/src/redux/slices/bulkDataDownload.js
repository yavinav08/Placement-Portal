import { createSlice, current } from "@reduxjs/toolkit";
import showToast, { showError } from "../../utils/showToast";
import axios from "axios";
import { resolvePath } from "react-router-dom";
import { BACKEND_API, fetchDummyUser as fetchDummyUserApi } from "../../api";

const initialState = {
  recruiterDetails: [],
  recruiterId: null,
  studentDetails: [],
  testKey: ["kuch", "bhi", "daala", "hai"],
  error: null, //remove this later
};
export function companyData(action) {
  return async function fetchProductThunk(dispatch, getState) {
    const curr_state = getState();
    // console.log("Heloooo", curr_state.bulkDownloadData.recruiterDetails);
    const data = curr_state.bulkDownloadData.recruiterDetails;
    const noOfData = data.length;
    showToast({
      msg: noOfData !== 0 ? "Data downloading" : "Please select atleast one",
      type: noOfData !== 0 ? "loading" : "error",
    });
    if (noOfData === 0) return;
    try {
      const res = await axios.post(
        `${BACKEND_API}/company/downloadcompanyDetails`,
        {
          data: data,
          companyId: curr_state.bulkDownloadData.recruiterId,
        },
        {
          responseType: "blob",
          withCredentials: true,
        }
      );
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(new Blob([res.data]));
      link.setAttribute("download", "company_data.xlsx");
      document.body.appendChild(link);
      link.click();
      showToast({
        msg: "Data downloaded successfully",
        type: "success",
      });
    } catch (err) {
      showError(err);
    }
  };
}
export function studentData(action, jobId = null) {
  return async function fetchProductThunk(dispatch, getState) {
    const curr_state = getState();
    // console.log("Heloooo", curr_state.bulkDownloadData.studentDetails);
    const data = curr_state.bulkDownloadData.studentDetails;
    const noOfData = data.length;
    showToast({
      msg: noOfData !== 0 ? "Data downloading" : "Please select atleast one",
      type: noOfData !== 0 ? "loading" : "error",
    });
    if (noOfData === 0) return;
    let url;

    if (jobId) {
      url = `${BACKEND_API}/job/downloadAllReg/${jobId}`;
    } else {
      url = `${BACKEND_API}/student/admin/downloadstudentDetails`;
    }

    try {
      const res = await axios.post(
        url,
        {
          data: data,
        },
        {
          responseType: "blob",
          withCredentials: true,
        }
      );
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(new Blob([res.data]));
      link.setAttribute("download", "student_data.xlsx");
      document.body.appendChild(link);
      link.click();
      showToast({
        msg: "Data downloaded successfully",
        type: "success",
      });
    } catch (err) {
      showError(err);
    }
  };
}

const bulkDataDownload = createSlice({
  name: "bulkDataDownload",
  initialState,
  reducers: {
    setRecruiter(state, action) {
      state.recruiterId = action.payload;
    },
    addNewDataField: (state, action) => {
      // console.log("I am adding this id: ", action.payload.key);
      !state[action.payload.typeOfData].find(
        (val) => val === action.payload.key
      ) && state[action.payload.typeOfData].push(action.payload.key);
    },
    deleteDataField: (state, action) => {
      // console.log("I am deleting this id: ", action.payload.key);
      const updatedState = current(state[action.payload.typeOfData]).filter(
        (data) => {
          return data !== action.payload.key;
        }
      );
      return { ...state, [action.payload.typeOfData]: updatedState };
    },
    clearDownloadData: (state, action) => {
      return { ...state, [action.payload]: [] };
    },
    setDownloadData: (state, action) => {
      // console.log(action);
      state[action.payload.typeOfData] = state[
        action.payload.typeOfData
      ].concat(action.payload.keys);
    },
    downloadData: (state, action) => {
      // console.log("All the selected fields: ", current(state[action.payload]));
      const noOfData = current(state[action.payload]).length;
    },
  },
});

export default bulkDataDownload.reducer;
export const {
  addNewDataField,
  deleteDataField,
  downloadData,
  clearDownloadData,
  setRecruiter,
  setDownloadData,
} = bulkDataDownload.actions;
