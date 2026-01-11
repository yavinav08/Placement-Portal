import jafApi from "../../../api/jaf";
import showToast from "../../../utils/showToast";
import { setJAF, setLoading, updateJAF } from "./jafSlice";

export const updateJAFAction = (updateData, IsformData = false) => {
  return async (dispatch, getState) => {
    const jobId = getState().jaf.jafData._id;
    if (!jobId) {
      showToast({
        msg: "No JAF created !!",
        type: "error",
      });
      return;
    }
    dispatch(setLoading());
    try {
      let data = updateData;
      if (IsformData) {
        const formData = new FormData();
        for (let [k, v] of Object.entries(updateData)) {
          if (!v) formData.append(k, "");
          else formData.append(k, v);
        }
      }
      showToast({
        msg:"Saving JAF..",
        type: "loading",
        duration: 700
      });
      const res = await jafApi.updateJAF(jobId, data, IsformData);
      dispatch(updateJAF(res.data.data));
      showToast({
        msg: "JAF Saved!!",
        type: "success",
      });
      dispatch(setLoading());
    } catch (err) {
      dispatch(setLoading());
      showToast({
        msg: err.response.data?.msg || "Something went wrong",
        type: "error",
      });
    }
  };
};

export const approveJAFAction = () => {
  return async (dispatch, getState) => {
    const jobId = getState().jaf.jafData._id;
    if (!jobId) {
      showToast({
        msg: "No JAF created !!",
        type: "error",
      });
      return;
    }
    dispatch(setLoading());
    try {
      let data = {};
      const res = await jafApi.approveJAF(jobId, data);
      dispatch(updateJAF({status: "Approved"}));
      showToast({
        msg: "JAF Approved!!",
        type: "success",
      });
      dispatch(setLoading());
    } catch (err) {
      dispatch(setLoading());
      showToast({
        msg: err.response.data?.msg || "Something went wrong",
        type: "error",
      });
    }
  };
}

export const sendJAFMail = (type) => {
  return async (dispatch, getState) => {
    const jobId = getState().jaf.jafData._id;
    if (!jobId) {
      showToast({
        msg: "No JAF created !!",
        type: "error",
      });
      return;
    }
    dispatch(setLoading());
    try {
      let data = {};
      const res = await jafApi.sendJAFinfo(jobId, data,type);
      showToast({
        msg: "Information sent to students!!",
        type: "success",
      });
      dispatch(setLoading());
    } catch (err) {
      dispatch(setLoading());
      showToast({
        msg: err.response.data?.msg || "Something went wrong",
        type: "error",
      });
    }
  };
}

export const createJAFAction = (jafData, IsformData = false) => {
  return async (dispatch, getState) => {
    dispatch(setLoading());
    try {
      let data = jafData;
      if (IsformData) {
        const formData = new FormData();
        for (let [k, v] of Object.entries(jafData)) {
          if (!v) formData.append(k, "");
          else formData.append(k, v);
        }
      }
      const res = await jafApi.createJAF(data, IsformData);
      dispatch(setJAF(res.data.data));
      showToast({
        msg: "Job Application Created",
        type: "success",
      });
      dispatch(setLoading());
    } catch (err) {
      dispatch(setLoading());
      showToast({
        msg: err.response.data?.msg || "Something went wrong",
        type: "error",
      });
    }
  };
};

export const getJAFAction = (jafID,role) => {
  return async (dispatch, getState) => {
    dispatch(setLoading());
    try {
      const res = await jafApi.getJAF(jafID,role);
      dispatch(setJAF(res.data.data));
      showToast({
        msg: "JAF Data fetched",
        type: "success",
      });
      dispatch(setLoading());
    } catch (err) {
      dispatch(setLoading());
      showToast({
        msg: err.response.data?.msg || "Something went wrong",
        type: "error",
      });
    }
  };
};
