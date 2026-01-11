import React, { useState, useEffect } from "react";
import { Link, useLinkClickHandler } from "react-router-dom";
import styles from "./CompanySideNav.module.css";
import cx from "classnames";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import showToast from "../../../utils/showToast";

const CompanySideNav = (props) => {
  const navigate = useNavigate();
  const path = useLocation().pathname;
  const [navlink, setNavlink] = useState("basic-information");
  const jaf = useSelector((state) => state.jaf.jafData);
  useEffect(() => {
    const pathname =
      path.split("/")[path.split("/").length - 1] !== ""
        ? path.split("/")[path.split("/").length - 1]
        : path.split("/")[path.split("/").length - 2];
    setNavlink(pathname);
  });
  return (
    <>
      <div
        className={`  ${styles.profile_nav}  w-full max-w-[1129px] min-h-[30px]`}
      >
        {props.sidenavbararr.map((link) => (
          <div
            className={`${styles.profile_nav_heading} flex flex-row gap-2 items-center justify-center`}
            onClick={() => {
              link.onClick && link.onClick();
              if (jaf?._id) {
                navigate(`./${link.path}/`);
              } else {
                // showToast({
                //   msg: "Please create JAF!",
                //   type: "error",
                // });
              }
            }}
            style={{
              color: jaf?._id ? "#353B47" : "rgb(124 128 135)",
              cursor: jaf?._id ? "pointer" : "not-allowed",
              borderBottom:
                navlink == link.path ? "3px solid #1E5AD1" : "#ffffff",
            }}
          >
            {link.title}
            {jaf && jaf[link.checkKey] && (
              <span>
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
                    d="M11.2008 5.59998L6.80078 9.99998L4.80078 7.99998"
                    stroke="#107C10"
                    stroke-width="0.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default CompanySideNav;
