import React, { useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./NavBar.module.css";
const RouteNavbar = (props) => {
  const mobNav = useRef();
  const nabDiv = useRef();

  const activeClassFunc = ({ isActive }) => {
    if (isActive) {
      return `${styles.link} ${styles.active} py-2`;
    }
    return styles.link + " py-2";
  };

  const width = props.mobWidth;

  let linksDesktop = [];
  for (let i = 0; i < props.text.length; i++) {
    linksDesktop = [
      ...linksDesktop,
      <NavLink id={i} className={activeClassFunc} to={`${props.routes[i]}`}>
        {" "}
        {props.text[i]}{" "}
      </NavLink>,
    ];
  }
  return (
    <div className={`${styles.routeNavbar} relative px-5`}>
      {props.children}
      <div
        className={`${styles.links} flex gap-4 items-center`}
        style={{ borderBottom: "1px solid #E8E9EA", overflow: "auto", }}
      >
        {linksDesktop}
      </div>

      {/* <div
        className={`${width} flex md:hidden ${styles.linkCont}`}
        ref={nabDiv}
      >
        <div className="flex flex-col">
          <div
            className={`flex flex-col`}
            ref={mobNav}
            style={{ borderBottom: "1px solid #E8E9EA" }}
          >
            {linksDesktop}
          </div>
        </div>
      </div> */}
    </div>
  );
};
export default RouteNavbar;
