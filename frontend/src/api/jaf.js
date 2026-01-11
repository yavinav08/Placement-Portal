import { API } from "./index";

const jafApi = {
  createJAF: (data, formData = false) =>
    API.request({
      method: "POST",
      url: `/job`,
      data: data,
      headers: {
        "Content-Type": formData ? "multipart/form-data" : "application/json",
      },
    }),
  updateJAF: (jafId, data, formData = false) =>
    API.request({
      method: "PUT",
      url: `/job/${jafId}`,
      data: data,
      headers: {
        "Content-Type": formData ? "multipart/form-data" : "application/json",
      },
    }),
  getJAF: (jafId,role) =>
    API.request({
      method: "GET",
      url: `/job/${jafId}`,
      headers: {
        'user-role': role
      }
    }),

    approveJAF: (jafId, data) =>
    API.request({
      method: "PUT",
      url: `/job/approve/${jafId}`,
      data: data,
      headers: {
        "Content-Type": "application/json",
      },
    }),

    sendJAFinfo: (jafId, data,type) =>
    API.request({
      method: "PUT",
      url: `/job/sendInfo/${jafId}`,
      data: data,
      headers: {
        "Content-Type": "application/json",
      },
      params: {
        type: type
      }
    }),
};
export default jafApi;
