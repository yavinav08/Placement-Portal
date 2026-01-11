import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import RecruiterFormOne from "./RecruiterFormOne";
import RecruiterFormTwo from "./RecruiterFormTwo";
import RecruiterFormThree from "./RecruiterFormThree";
import RecruiterFormFour from "./RecruiterFormFour";
import LoginScreen from "../LoginRecruiter/LoginScreen";
import RegisterHome from "./RegisterHome";
import "../login.css";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";
const RegisterScreen = () => {
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <>
      <Helmet>
        <title>Register | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <Routes>
        <Route exact path="/" element={<RegisterHome />}></Route>
      </Routes>
    </>
  );
};

export default RegisterScreen;
