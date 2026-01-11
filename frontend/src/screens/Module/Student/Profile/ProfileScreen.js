import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router-dom";
import BasicInfoScreen from "./BasicInfo/BasicInfoScreen.js";
import AddressScreen from "./Address/AddressScreen.js";
import SchoolingScreen from "./Schooling/SchoolingScreen.js";
import AcademicsScreen from "./Academics/AcademicsScreen.js";
import EntranceExamScreen from "./EntranceExam/EntranceExamScreen.js";
import CpiScreen from "./Cpi/CpiScreen.js";
import ProfileNav from "../../../../components/Student/Profile/ProfileNav.js";
import styles from "./ProfileScreen.module.css";
import { useSelector } from "react-redux";
import moment from "moment";
import { Helmet } from "react-helmet";
import RouteNavbar from "../../../../components/global/TableNav/NavBar";

const ProfileScreen = () => {
  const navLinks = [
    "Basic Information",
    "Address",
    "Schooling",
    "Entrance Exam",
    "Academics",
    "CPI",
  ];
  const authData = useSelector((state) => state.authData.authData);
  return (
    <>
      <Helmet>
        <title>Student Profile | Placement Portal</title>
      </Helmet>
      <div className="flex flex-row-reverse text-gray-400 font-bold">
        <h5 className="pr-6 text-sm">
          Last Updated on {moment.utc(authData?.updatedAt).format("DD/MM/YYYY")}
        </h5>
      </div>
      <div className={styles.profile_page}>
        <div className={styles.profile_header}>
          <h3 className="pl-2">Profile Update</h3>
          <div className="flex items-center gap-2">
            <svg
              width="12"
              height="10"
              viewBox="0 0 12 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.563673 9.25712L5.56524 0.25712C5.73988 -0.0571378 6.16874 -0.0833261 6.38575 0.178556L6.43933 0.25712L11.4409 9.25712C11.6119 9.56475 11.4197 9.93744 11.0892 9.99295L11.0039 10H1.00072C0.648776 10 0.416371 9.65098 0.528369 9.33516L0.563673 9.25712L5.56524 0.25712L0.563673 9.25712ZM6.00229 1.52932L1.85061 9H10.154L6.00229 1.52932ZM6.00229 6.87694C6.34641 6.87694 6.62537 7.15591 6.62537 7.50003C6.62537 7.84415 6.34641 8.12312 6.00229 8.12312C5.65816 8.12312 5.3792 7.84415 5.3792 7.50003C5.3792 7.15591 5.65816 6.87694 6.00229 6.87694ZM6.00191 4.00257C6.24737 4.00275 6.45138 4.17979 6.49354 4.41307L6.50152 4.50295L6.50076 5.50038C6.50055 5.77652 6.27652 6.00021 6.00038 6C5.75492 5.99981 5.5509 5.82278 5.50875 5.5895L5.50076 5.49962L5.50152 4.50218C5.50173 4.22604 5.72576 4.00235 6.00191 4.00257Z"
                fill="#D83B01"
              />
            </svg>

            <h5 className="text-red-600 text-sm">
              Kindly complete your Profile before CV verification deadline.
            </h5>
          </div>
        </div>
        <div className={styles.profile_content}>
          {/* <ProfileNav /> */}
          <RouteNavbar
            text={navLinks}
            routes={[
              "./basic-information",
              "./address",
              "./schooling",
              "./entrance-exam",
              "./academics",
              "./cpi",
            ]}
          />
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/student/profile/basic-information/" />}
            />
            <Route path="/basic-information/*" element={<BasicInfoScreen />} />
            <Route path="/address/*" element={<AddressScreen />} />
            <Route path="/schooling/*" element={<SchoolingScreen />} />
            <Route path="/academics/*" element={<AcademicsScreen />} />
            <Route path="/entrance-exam/*" element={<EntranceExamScreen />} />
            <Route path="/cpi/*" element={<CpiScreen />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

export default ProfileScreen;
