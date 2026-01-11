import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./ProfileNav.module.css";

const ProfileNav = () => {
  const navigate = useNavigate();
  const path = useLocation().pathname;
  const [navlink, setNavlink] = useState("details");

  useEffect(() => {
    const pathname =
      path.split("/")[path.split("/").length - 1] !== ""
        ? path.split("/")[path.split("/").length - 1]
        : path.split("/")[path.split("/").length - 2];
    setNavlink(pathname);
  });

  const navLinks = [
    {
      path: "basic-information",
      label: "Basic Information",
    },
    {
      path: "address",
      label: "Address",
    },
    {
      path: "schooling",
      label: "Schooling",
    },
    {
      path: "academics",
      label: "Academics",
    },
    {
      path: "entrance-exam",
      label: "Entrance Exam",
    },
    {
      path: "cpi",
      label: "CPI",
    },
  ];
  return (
    <>
      <div className={styles.profile_nav}>
        {navLinks.map((link) => (
          <div
            className={styles.profile_nav_heading}
            onClick={() => navigate(`/student/profile/${link.path}/`)}
            style={{
              backgroundColor: navlink == link.path ? "#1E5AD1" : "#ffffff",
              color: navlink == link.path ? "#ffffff" : "#353B47",
            }}
          >
            {link.label}
          </div>
        ))}
      </div>
    </>
  );
};

export default ProfileNav;
