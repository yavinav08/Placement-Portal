import { announcementsActions } from "./announcementSlice";
import annoucementsApi from "../../../api/announcementsApi";

export const fetchAnnouncements = () => {
  return async (dispatch) => {
    annoucementsApi
      .getAnnouncements()
      .then((res) => {
        dispatch(announcementsActions.replaceAnnouncements(res.data.data));
        dispatch(announcementsActions.setIsAnnouncementLoading(false));
      })
      .catch((err) => {
        console.log(err);
        dispatch(announcementsActions.setIsAnnouncementLoading(false));
      });
  };
};

export const fetchSavedAnnouncements = () => {
  return async (dispatch) => {
    annoucementsApi
      .getSavedAnnouncements()
      .then((res) => {
        dispatch(announcementsActions.replaceSavedAnnouncements(res.data.data));
        dispatch(announcementsActions.setIsSavedAnnouncementLoading(false));
      })
      .catch((err) => {
        console.log(err);
        dispatch(announcementsActions.setIsSavedAnnouncementLoading(false));
      });
  };
};
