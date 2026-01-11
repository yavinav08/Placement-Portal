import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import StudentScreen from "./Student/StudentScreen.js";
import CompanyScreen from "./Company/CompanyScreen.js";
import CoordinatorScreen from "./Coordinator/CoordinatorScreen.js";
import AdminScreen from "./Admin/AdminScreen.js";
import { useDispatch, useSelector } from "react-redux";
import RoleBasedAuthRoute from "../../hoc/RoleBasedAuthRoute.js";
import useAuthCheck from "../../hooks/useAuthCheck.js";
import Loading from "../../components/global/Loading.jsx";

const ModuleScreen = () => {
  const { isLoggedIn, loading } = useAuthCheck();
  return (
    <>
      {loading ? (
        <Loading />
      ) : !isLoggedIn ? (
        <Navigate to="/auth" />
      ) : (
        <Routes>
          <Route element={<RoleBasedAuthRoute allowedRoles={["student"]} />}>
            <Route exact path="/student/*" element={<StudentScreen />}></Route>
          </Route>
          <Route element={<RoleBasedAuthRoute allowedRoles={["company"]} />}>
            <Route exact path="/company/*" element={<CompanyScreen />}></Route>
          </Route>
          <Route
            element={<RoleBasedAuthRoute allowedRoles={["coordinator"]} />}
          >
            <Route
              exact
              path="/coordinator/*"
              element={<CoordinatorScreen />}
            ></Route>
          </Route>

          <Route exact path="/admin/*" element={<AdminScreen />}></Route>
        </Routes>
      )}
    </>
  );
};

export default ModuleScreen;
