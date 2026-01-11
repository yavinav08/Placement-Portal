import React, { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../../redux/slices/authSlice";
import styles from "./TopNavBar.module.css";
import { ReactComponent as Profile } from "../../../assets/Profile.svg";
import { ReactComponent as ArrowDown } from "../../../assets/ArrowDown.svg";
import { useMediaQuery } from "react-responsive";
import BackButton from "../BackButton/BackButton";

const TopNavBar = (props) => {
  const authData = useSelector((state) => state.authData.authData);
  const logoutref = useRef();
  const [subnav, setSubnav] = useState(false);
  const [cross, setCross] = useState(false);
  const dispatch = useDispatch();
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  const isMobile = useMediaQuery({ query: "(max-width: 786px)" });
  const navigate = useNavigate();
  const showSubnav = () => setSubnav(!subnav);
  const toogleSideNav = () => {
    const sideNav = document.getElementById("side-nav");
    const contentWrapper = document.getElementById("content-wrapper");
    if (isMobile) {
      contentWrapper.style.paddingLeft = !isMobile && "270px";
      sideNav.style.left = "0%";
    } else {
      if (cross) {
        contentWrapper.style.paddingLeft = "1rem";
        sideNav.style.left = "-300px";
      } else {
        contentWrapper.style.paddingLeft = !isMobile && "270px";
        sideNav.style.left = "0%";
      }
      setCross((prev) => !prev);
    }
  };

  const handleClickOutside = (e) => {
    // console.log(e.target);
    // console.log(logoutref.current);
    if (!logoutref.current.contains(e.target)) {
      setSubnav(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  });

  return (
    <>
      <nav className="flex justify-between w-full px-6 py-4 items-center  min-w-[250px]">
        <div className={`${isTabletOrMobile ? "hidden" : ""}`}>
          {/* <BackButton/> */}
        </div>
        <div className="w-[20px] h-[20px]">
          {isTabletOrMobile ? (
            !cross ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="16"
                height="16"
                viewBox="0 0 26 26"
                style={{ fill: "#000000" }}
                onClick={toogleSideNav}
              >
                <path d="M 0 4 L 0 6 L 26 6 L 26 4 Z M 0 12 L 0 14 L 26 14 L 26 12 Z M 0 20 L 0 22 L 26 22 L 26 20 Z"></path>
              </svg>
            ) : (
              <svg
                onClick={toogleSideNav}
                height="100%"
                id="Layer_1"
                style={{ enableBackground: "new 0 0 512 512" }}
                version="1.1"
                viewBox="0 0 512 512"
                width="100%"
              >
                <path d="M443.6,387.1L312.4,255.4l131.5-130c5.4-5.4,5.4-14.2,0-19.6l-37.4-37.6c-2.6-2.6-6.1-4-9.8-4c-3.7,0-7.2,1.5-9.8,4  L256,197.8L124.9,68.3c-2.6-2.6-6.1-4-9.8-4c-3.7,0-7.2,1.5-9.8,4L68,105.9c-5.4,5.4-5.4,14.2,0,19.6l131.5,130L68.4,387.1  c-2.6,2.6-4.1,6.1-4.1,9.8c0,3.7,1.4,7.2,4.1,9.8l37.4,37.6c2.7,2.7,6.2,4.1,9.8,4.1c3.5,0,7.1-1.3,9.8-4.1L256,313.1l130.7,131.1  c2.7,2.7,6.2,4.1,9.8,4.1c3.5,0,7.1-1.3,9.8-4.1l37.4-37.6c2.6-2.6,4.1-6.1,4.1-9.8C447.7,393.2,446.2,389.7,443.6,387.1z" />
              </svg>
            )
          ) : null}
        </div>
        <div
          className="relative cursor-pointer h-[11%] flex justify-end items-center z-10"
          onClick={showSubnav}
          ref={logoutref}
        >
          <Profile />
          <span className="px-2 text-sm text-[#2164E8] font-normal">
            {authData?.name || authData?.company_name || authData?.email}
          </span>
          <ArrowDown />
          <ul className="absolute top-8 w-full min-w-[120px]">
            {subnav &&
              props.topnavbararr.map((item, index) => {
                return (
                  <li
                    key={index}
                    className={styles.navtext}
                    onClick={
                      item.title === "Logout"
                        ? () => {
                            dispatch(logout());
                          }
                        : showSubnav
                    }
                  >
                    {item.title === "Logout" ? (
                      <p className="hover:bg-[lightgray]">
                        <span className={"font-semibold text-black"}>
                          {item.title}
                        </span>
                      </p>
                    ) : (
                      <Link to={item.path}>
                        <span className="font-semibold text-black">
                          {item.title}
                        </span>
                      </Link>
                    )}
                  </li>
                );
              })}
          </ul>
        </div>
      </nav>
    </>
  );
};
export default TopNavBar;
