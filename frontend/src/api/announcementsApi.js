import { API } from "./index";

const annoucementsApi = {
  getAnnouncements: (rollNumber) =>
    API.request({
      method: "GET",
      url: `/announcement`,
      withCredentials: true,
    }),
  postAnnouncements: (data) =>
    API.request({
      method: "POST",
      url: `/announcement`,
      data: data,
      withCredentials: true,
    }),
  addSavedAnnouncement: (id) =>
    API.request({
      method: "PUT",
      url: `/announcement/saveAnnouncement/${id}`,
      withCredentials: true,
    }),
  getSavedAnnouncements: () =>
    API.request({
      method: "GET",
      url: `/announcement/savedAnnouncements`,
      withCredentials: true,
    }),
  removeSavedAnnouncement: (id) =>
    API.request({
      method: "DELETE",
      url: `/announcement/removeSavedAnnouncement/${id}`,
      withCredentials: true,
    }),
};
export default annoucementsApi;
