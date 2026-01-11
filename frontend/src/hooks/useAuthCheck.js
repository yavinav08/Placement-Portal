import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";

import { verifyLogin } from "../api/studentApi";
import { setAuthdata } from "../redux/slices/authSlice";

const useAuthCheck = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const checkLogin = async () => {
    try {
      const res = await verifyLogin();
      dispatch(setAuthdata(res.data.isLoggedIn));
      setIsLoggedIn(res.data.isLoggedIn);
      // setIsLoggedIn({ email: "company@gmail.com", role: "company" });
      // dispatch(setAuthdata({ email: "company@gmail.com", role: "company" }));
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return { isLoggedIn, loading };
};

export default useAuthCheck;
