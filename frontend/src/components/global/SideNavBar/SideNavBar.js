import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./SideNavBar.module.css";
import logo from "../../../assets/pics/iitglogo.png";
import cx from "classnames";
import { useMediaQuery } from "react-responsive";
import { useSelector } from "react-redux";

const SideNavBar = (props) => {
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  const authData = useSelector((state) => state.authData.authData);
  const isMobile = useMediaQuery({ query: "(max-width: 786px)" });

  const isLocked = !authData?.cv_verified || !authData?.fee_paid;
  const toogleSideNav = () => {
    const sideNav = document.getElementById("side-nav");
    const contentWrapper = document.getElementById("content-wrapper");
    contentWrapper.style.paddingLeft = "1rem";
    sideNav.style.left = "-300px";
  };

  let location = useLocation();
  useEffect(() => {}, [location]);
  return (
    <>
      <nav
        className={styles.navmenu}
        style={{
          transition: "all ease-in 350ms",
          left: isTabletOrMobile ? "-300px" : "0%",
          zIndex: "10000",
        }}
        id="side-nav"
      >
        <ul className={styles.navmenuitem + " relative"}>
          {isMobile && (
            <svg
              onClick={toogleSideNav}
              className="absolute w-6 h-6 top-[2%] right-[-18%] "
              height="100%"
              id="Layer_1"
              style={{ enableBackground: "new 0 0 512 512" }}
              version="1.1"
              viewBox="0 0 512 512"
              width="100%"
            >
              <path d="M443.6,387.1L312.4,255.4l131.5-130c5.4-5.4,5.4-14.2,0-19.6l-37.4-37.6c-2.6-2.6-6.1-4-9.8-4c-3.7,0-7.2,1.5-9.8,4  L256,197.8L124.9,68.3c-2.6-2.6-6.1-4-9.8-4c-3.7,0-7.2,1.5-9.8,4L68,105.9c-5.4,5.4-5.4,14.2,0,19.6l131.5,130L68.4,387.1  c-2.6,2.6-4.1,6.1-4.1,9.8c0,3.7,1.4,7.2,4.1,9.8l37.4,37.6c2.7,2.7,6.2,4.1,9.8,4.1c3.5,0,7.1-1.3,9.8-4.1L256,313.1l130.7,131.1  c2.7,2.7,6.2,4.1,9.8,4.1c3.5,0,7.1-1.3,9.8-4.1l37.4-37.6c2.6-2.6,4.1-6.1,4.1-9.8C447.7,393.2,446.2,389.7,443.6,387.1z" />
            </svg>
          )}
          <nav className={styles.sidenavheader}>
            <img src={logo} alt="Logo" className={styles.imglogo} />
            <span className={styles.placement}>Placement Portal</span>
          </nav>
          {props.sidenavbararr.map((item, index) => {
            // console.log(item.path, location)
            return (
              <li
                key={index}
                className={
                  cx(styles[item.cName], styles.navTab) +
                  `${item.check && isLocked ? " hover:cursor-not-allowed" : ""}`
                }
              >
                <Link
                  to={item.check ? (!isLocked && item.path) || "" : item.path}
                  onClick={() => item.onClick && item.onClick()}
                  className={`${
                    item.check && isLocked ? "pointer-events-none" : ""
                  } ${item.path === location?.pathname ? styles.act : ""}`}
                >
                  <span className={item.check && isLocked && "text-[#BCBEC2]"}>
                    {item.title}
                  </span>
                  <span className="ml-2">
                    {item.check && isLocked && (
                      <svg
                        width="12"
                        height="16"
                        viewBox="0 0 12 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3 5V3.5C3 1.84315 4.34315 0.5 6 0.5C7.65685 0.5 9 1.84315 9 3.5V5H10.5C11.3284 5 12 5.67157 12 6.5V14C12 14.8284 11.3284 15.5 10.5 15.5H1.5C0.671573 15.5 0 14.8284 0 14V6.5C0 5.67157 0.671573 5 1.5 5H3ZM4.5 3.5V5H7.5V3.5C7.5 2.67157 6.82843 2 6 2C5.17157 2 4.5 2.67157 4.5 3.5Z"
                          fill="#BCBEC2"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="ml-2">
                    {item.checkComplete && authData && authData[item.checkKey] && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle
                          cx="8"
                          cy="8"
                          r="7.6"
                          stroke="#107C10"
                          stroke-width="0.8"
                        />
                        <path
                          d="M11.1998 5.59985L6.7998 9.99985L4.7998 7.99985"
                          stroke="#107C10"
                          stroke-width="0.8"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div
          className="flex items-center mx-auto mb-7 justify-between cursor-pointer text-[black] text-[15px] transition ease-in-out delay-50  hover:-translate-y-2 hover:scale-100  duration-300  group "
          onClick={() => window.open("https://swc.iitg.ac.in/", "_blank")}
        >
          <svg
            width="23"
            height="16"
            viewBox="0 0 23 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.60303 0L10.2221 0L5.65331 7.83072L6.98057 10.3579L13.0686 0L17.8824 0L22.4928 7.93602L17.8294 16L12.2014 16L16.856 8.01495L15.449 5.66337L9.3431 16H4.60891L0 7.83002L4.60303 0Z"
              fill="black"
            />
          </svg>
          <p className=" ml-2 flex items-center  font-semibold text-[black]">
            <span className=" ">Students' Web Committee</span>
          </p>
        </div>
      </nav>
    </>
  );
};

export default SideNavBar;
