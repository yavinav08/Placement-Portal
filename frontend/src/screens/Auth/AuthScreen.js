import React from "react";
import { useSelector } from "react-redux";
import { Routes, Route, Navigate } from "react-router-dom";
import useAuthCheck from "../../hooks/useAuthCheck.js";
import LoginScreen from "./Login/LoginScreen.jsx";
import LoginHome from "./LoginHome.js";
import LoginScreenRecruiter from "./LoginRecruiter/LoginScreen.jsx";
import PasswordReset from "./PasswordReset/PasswordReset.jsx";
import RegisterScreen from "./Register/RegisterScreen.js";
import ResetLink from "./PasswordReset/ResetLink.jsx";
import PasswordResetNew from "./PasswordReset/PasswordResetNew.jsx";
import PasswordSet from "./PasswordReset/PasswordSet.jsx";
import { Helmet } from "react-helmet";
import ErrorPage from "../ErrorPage.js";
import * as Sentry from "@sentry/react";
import Loading from "../../components/global/Loading.jsx";
const AuthScreen = () => {
  const { isLoggedIn, loading } = useAuthCheck();
  if (loading) {
    return <Loading />;
  }
  if (isLoggedIn && isLoggedIn.role) {
    return <Navigate to={`/${isLoggedIn?.role?.toLowerCase()}`} />;
  }
  return (
    <>
      <Helmet>
        <title>IITG Careers | Placement Portal</title>
      </Helmet>
      <Sentry.ErrorBoundary
        fallback={
          <ErrorPage
            text="An error has occurred! Please refresh the page or contact
      placement@iitg.ac.in if the issue persits"
          />
        }
      >
        <Routes>
          <Route exact path="/" element={<LoginHome />}></Route>
          <Route exact path="/register/*" element={<RegisterScreen />}></Route>
          <Route exact path="/login/" element={<LoginScreen />}></Route>
          <Route
            exact
            path="/login/recruiter/"
            element={<LoginScreenRecruiter />}
          ></Route>
          <Route
            exact
            path="/login/recruiter/reset"
            element={<PasswordReset />}
          ></Route>
          <Route
            exact
            path="/login/recruiter/reset/resetlink"
            element={<ResetLink />}
          ></Route>
          <Route
            exact
            path="/login/recruiter/reset/:email/:token"
            element={<PasswordResetNew />}
          ></Route>
          <Route
            exact
            path="/login/recruiter/passwordset"
            element={<PasswordSet />}
          ></Route>

          <Route exact path="/error" element={<ErrorPage />} />
        </Routes>
      </Sentry.ErrorBoundary>
    </>
  );
};

export default AuthScreen;
