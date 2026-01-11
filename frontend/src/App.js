import React, { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthScreen from "./screens/Auth/AuthScreen";
import ModuleScreen from "./screens/Module/ModuleScreen";
import Page404 from "./screens/Page404.js";
import ErrorPage from "./screens/ErrorPage.js";
import axios from "axios";
import { Helmet } from "react-helmet";
import { BASEURL } from "./constant";
import { useMediaQuery } from "react-responsive";
import * as Sentry from "@sentry/react";
// git check
const IS_PROD = process.env.REACT_APP_ENV === "production";
function App() {
  if (IS_PROD) {
    window.console.log = () => {};
  }

  useEffect(() => {
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        const { status } = error.response;
        if (status === 401) {
          window.location = BASEURL + "/auth";
        }
        return Promise.reject(error);
      }
    );
  }, []);
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <Sentry.ErrorBoundary
      fallback={
        <ErrorPage
          text="An error has occurred! Please refresh the page or contact
      placement@iitg.ac.in if the issue persits"
        />
      }
    >
      <Helmet>
        <meta name="description" content="Welcome to IIG Placement Portal." />
        <meta
          name="keywords"
          content="IITG, IITG Placement,IITG Placement Statistics, ccd IITG, IITG Placement portal, SWC IITG,IIT Guwahati"
        ></meta>
        {/* <!-- Google / Search Engine Tags --> */}
        <meta itemprop="name" content="IITG Placement" />
        <meta
          itemprop="description"
          content="Welcome to IIG Placement Portal."
        />
        <meta
          itemprop="image"
          content="https://online.iitg.ac.in/tnp/static/media/iitglogo.d364692baec36d70b8ff.png"
        />

        {/* <!-- Facebook Meta Tags --> */}
        <meta property="og:url" content="https://online.iitg.ac.i/tnp" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="IITG Placement" />
        <meta
          property="og:description"
          content="Welcome to IITG Placement Portal."
        />
        <meta
          property="og:image"
          content="https://online.iitg.ac.in/tnp/static/media/iitglogo.d364692baec36d70b8ff.png"
        />

        {/* <!-- Twitter Meta Tags --> */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="IITG Placement" />
        <meta
          name="twitter:description"
          content="Welcome to IITG Placement Portal."
        />
        <meta
          name="twitter:image"
          content="https://online.iitg.ac.in/tnp/static/media/iitglogo.d364692baec36d70b8ff.png"
        />
      </Helmet>
      <BrowserRouter basename={BASEURL}>
        <Routes>
          <Route exact path="/" element={<Navigate to="/auth" />} />
          <Route exact path="/*" element={<ModuleScreen />}></Route>
          <Route exact path="/auth/*" element={<AuthScreen />}></Route>
          <Route exact path="*" element={<Page404 />}></Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </Sentry.ErrorBoundary>
  );
}

export default App;
