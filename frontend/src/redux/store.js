import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import modalReducer from "./slices/modalSlice";
import authRegisterSlice from "./slices/authRegisterSlice";
import bulkDownloadDataReducer from "./slices/bulkDataDownload";
import updateProfileSlice from "./slices/updateProfile";
import announcementSlice from "./slices/announcement/announcementSlice";
import jafSlice from "./slices/jafData/jafSlice";
import studentSlice from "./slices/student/studentSlice";

const combinedReducer = {
  authData: authReducer,
  companyRegister: authRegisterSlice,
  modal: modalReducer,
  bulkDownloadData: bulkDownloadDataReducer,
  announcement: announcementSlice,
  profile: updateProfileSlice,
  jaf: jafSlice,
  student: studentSlice,
};

const store = configureStore({
  reducer: combinedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
