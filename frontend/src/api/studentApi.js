import { API } from ".";

export const getHomePageData = () => {
  return API.get("/student/homepage");
};
export const getEligibleJobs = () => {
  return API.get("/student/eligibleJobs"); //change this url later
};
export const getEligibleJobsWithTag = (tag) => {
  return API.get(`/student/eligibleJobs?tag=${tag}`);
};

export const getAppliedJobsSlotWise = (id) => {
  return API.get(`/student/appliedJobsSlotwise/${id}`);
};
export const getAllAppliedJobs= () => {
  return API.get(`/student/jobStatus`);
};

export const getCurrSlotJobs = () => {
  return API.get("/job/getAllCurrSlotJobs"); 
};
export const getPrevSlotJobs = () => {
  return API.get("/job/getAllPrevSlotJobs"); 
};
export const applyJob = (jobId, profile) => {
  return API.put(`/student/apply/${jobId}`, { profile });
};

export const sendResetPasswordLink = (email) => {
  return API.post("/company/reset-password", {
    email,
  });
};

export const getCalenderEvents = () => {
  return API.get('/calendar/deadlinesForStudent');
};

export const resetPassword = (email, token, password) => {
  return API.put(`/company/reset-password/${email}/${token}`, {
    password,
  });
};

export const withdrawJob = (jobId) => {
  return API.put(`/student/withdraw/${jobId}`);
};

export const verifyLogin = () => {
  return API.get("/verifyLogin");
};

export const getPreferenceList = () => {
  return API.get("/student/list/");
};

export const updatePreferenceList = (preference_list) => {
  return API.put("/student/list", {
    preference_list: preference_list,
  });
};
