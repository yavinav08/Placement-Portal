import axios from "axios";
import { createAxiosInstance } from "./createAxiosInstance";
import showToast, { showError } from "../utils/showToast";
export const BACKEND_API =
  process.env.REACT_APP_BASEAPIURL || "http://localhost:5000/placements/api";
export const BASEURL = process.env.REACT_APP_BASEURL || "/";
// define all the different API instances here
export const API = createAxiosInstance(BACKEND_API);

export const fetchDummyUser = () =>
  API.get("https://jsonplaceholder.typicode.com/users");

export const getEligibleJobs = () => {
  return API.get("/student/eligibleJobs"); //change this url later
};

export const getAllJobs = () => {
  return API.get("/job", { withCredentials: true });
};

export const getAppliedJobs = () => {
  return API.get("/jobsApplied", { withCredentials: true });
};

export const getAllCompanies = () => {
  return API.get("/company/get-company/all");
};
export const getAllStudents = () => {
  return API.get("/student/admin");
};
export const getAllPlacedStudents = () => {
  return API.get("/student/admin/getSelectedStudentsData");
};

export const downloadAllPlacedStudentsData = () => {
  return API.post("/student/admin/getSelectedStudentsData",{}, {responseType: "blob"});
};
export const downloadAllUnplacedStudentsData = () => {
  return API.post("/student/admin/getStudentsDataUnselected",{}, {responseType: "blob"});
};
export const getAllProgrammes = () => {
  return API.get("/programme");
};
export const getAllSlots = () => {
  return API.get("/slotspot");
};
export const getCurrentSlot = () => {
  return API.get("/slotspot/current");
};
export const getJobDaywise=(id)=>{
  return API.get(`job/getDaywiseJob/${id}`);
}
export const AddSlot = (
  name,
  is_slot,
  priority
) => {
  return API.post("/slotspot/createSlot", {
    name,
    is_slot,
    priority
  });
};

export const DelSlot = (slotId) =>
API.delete(`/slotspot/deleteSlot/${slotId}`);


export const applyJob = (jobId, profile) => {
  return API.put(`/student/apply/${jobId}`, { profile });
};

export const sendResetPasswordLink = (email) => {
  return API.post("/company/reset-password", {
    email,
  });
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

export const downloadPreferenceList = () => {
  showToast({
    msg: "Downloading Preferences",
    type: "loading",
  });
  try{
    const res=  axios.get("/student/admin/list/download");
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(new Blob([res.data]));
    link.setAttribute("download", "preference_data.csv");
    document.body.appendChild(link);
    link.click();
  }catch(err){
    showError(err);
  }
  
};

export const getJobsFromCompany = (company_id) => {
  return API.get(`/company/getAllJobsForCompany`);
};

export const getAllCalenderEvents = () => {
  return API.get("/calendar/getAllDeadlines");
};

export const postCalendarEvent = (event) => {
  return API.post("/calendar/addCustomDeadline", event);
};

export const deleteCalendarEvent = (event) => {
  return API.delete(`/calendar/deleteCustomDeadline`, {data: event});
};

export const getRegisteredStudents = (jobId) => {
  return API.get(`/job/${jobId}/registered/`);
};

export const getQueries = () => {
  return API.get(`/query`);
};

export const AddProgramme = (
  programme,
  department,
  discipline,
  major,
  minor
) => {
  return API.post("/programme", {
    programme,
    department,
    discipline,
    major,
    minor,
  });
};

export const DelProgramme = (programmeId) =>
  API.delete(`/programme/${programmeId}`);

export const getStudent = (studentId) => {
  return API.get(`/student/admin/profile/${studentId}`);
};

export const downloadJobs = async (filters = {}) => {
  showToast({
    msg: "Data Downloading",
    type: "loading",
  });
  try {
    const res = await axios.post(`${BACKEND_API}/job/downloadJobs`, filters, {
      responseType: "blob",
      withCredentials: true,
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(new Blob([res.data]));
    link.setAttribute("download", "job_data.xlsx");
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

export const downloadCVs = async (jobId) => {
  showToast({
    msg: "CVs zip may take a few mins.Please continue using portal, till we are compling the student resumes.",
    type: "loading",
    duration: 20000,
  });
  try {
    const res = await axios.get(`${BACKEND_API}/job/downloadJobCVs/${jobId}`, {
      responseType: "blob",
      withCredentials: true,
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(new Blob([res.data]));
    link.setAttribute("download", `IITG_Resumes_JAF${jobId}.zip`);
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

export const verifyCvApi = (studentId, data) =>
  API.put(`/student/admin/profile/${studentId}`, data);

export const getRegisteredStudent = (jobId, cvId) => {
  return API.get(`/job/${jobId}/registered/${cvId}`);
};

export const uploadStudentDataApi = (data) =>{
  return API.post(`/student/admin/studentDataUpload`, data, {
    "Content-Type": "multipart/form-data",
  });
}

  export const uploadShortlistApi = (id,data) =>{
  return API.put(`/student/admin/shortListUpload/${id}`, data, {
    "Content-Type": "multipart/form-data",
  });
}

  export const uploadWaitlistApi = (id,data) =>{
   return API.put(`/student/admin/waitListUpload/${id}`, data, {
    "Content-Type": "multipart/form-data",
  });
  }
  export const uploadResultApi = (id,data) =>{
    return API.put(`/student/admin/resultUpload/${id}`, data, {
    "Content-Type": "multipart/form-data",
  });
}
export const getAnnouncementApi = (id) => {
  return API.get(`/announcement/${id}`);
};

export const getEmailsAPI = () => API.get("/coordinator/emails");
