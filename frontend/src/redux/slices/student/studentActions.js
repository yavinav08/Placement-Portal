import {
  getEligibleJobs,
  getCurrSlotJobs,
  getPrevSlotJobs,
  getHomePageData,
  getPreferenceList,
} from "../../../api/studentApi";
import showToast, { showError } from "../../../utils/showToast";
import { studentActions } from "./studentSlice";

export const fetchHomePageData = () => {
  return async (dispatch) => {
    getHomePageData()
      .then((res) => {
        dispatch(studentActions.setAnnouncements(res.data.announcements));
        dispatch(studentActions.setProfile(res.data.profile));
        dispatch(studentActions.setIsHomeLoading(false));
      })
      .catch((err) => {
        // console.log(err);
        // showToast({ msg: "Something went wrong while loading this page", type: "error" })
        showError(err);
      });
  };
};

export const fetchEligibleJobs = () => {
  return async (dispatch) => {
    getEligibleJobs()
      .then((res) => {
        console.log(res);
        dispatch(studentActions.setEligibleJobs(res.data.data));
        dispatch(studentActions.setIsEligibleJobsLoading(false));
      })
      .catch((err) => {
        console.log(err);
        showToast({
          msg: "Something went wrong while loading this page",
          type: "error",
        });
      });
  };
};

export const fetchCurrSlotJobs = () => {
  return async (dispatch) => {
    getCurrSlotJobs()
      .then((res) => {
        console.log(res);
        dispatch(studentActions.setCurrJobs(res.data.data));
        dispatch(studentActions.setIsCurrJobsLoading(false));
      })
      .catch((err) => {
        console.log(err);
        showToast({
          msg: "Something went wrong while loading this page",
          type: "error",
        });
      });
  };
};

export const fetchPrevSlotJobs = () => {
  return async (dispatch) => {
    getCurrSlotJobs()
      .then((res) => {
        console.log(res);
        dispatch(studentActions.setPrevJobs(res.data.data));
        dispatch(studentActions.setIsPrevJobsLoading(false));
      })
      .catch((err) => {
        console.log(err);
        showToast({
          msg: "Something went wrong while loading this page",
          type: "error",
        });
      });
  };
};

export const fetchPreferenceList = () => {
  return async (dispatch) => {
    getPreferenceList()
      .then((res) => {
        dispatch(studentActions.setPreferenceList(res.data.data));
        dispatch(studentActions.setIsPreferenceListLoading(false));
      })
      .catch((err) => {
        console.log(err);
        if (err.response.status != 403) {
          showError(err);
        }
      });
  };
};
