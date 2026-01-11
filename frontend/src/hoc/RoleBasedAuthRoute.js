import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import showToast from "../utils/showToast";

const RoleBasedAuthRoute = ({ allowedRoles }) => {
  const { authData } = useSelector((state) => state.authData);
  // console.log("Role baed auth");
  const checkRoles = (userRoles) => {
    let found = false;
    for (var i = 0; i < allowedRoles.length; i++) {
      if (userRoles.indexOf(allowedRoles[i]) > -1) {
        found = true;
        break;
      }
    }
    return found;
  };

  const handleRedirect = (authData) => {
    showToast({
      msg: "You are not authorized !!",
      type: "error",
    });
    return <Navigate to={`/${authData?.role?.toLowerCase()}`} />;
  };

  return (
    authData &&
    (checkRoles([authData?.role]) ? <Outlet /> : handleRedirect(authData))
  );
};

export default RoleBasedAuthRoute;
