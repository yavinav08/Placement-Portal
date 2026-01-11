import React from "react";
import { useMediaQuery } from "react-responsive";
// import { useNavigate } from "react-router-dom";

const Footer = ({ ref }) => {
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 1224px)" });
  return (
    <div
      className="fixed bottom-0 w-full"
      style={{ left: isTabletOrMobile ? 0 : "5%" }}
      id="footer"
      ref={ref}
    >
      <div className="w-full h-10 sm:h-12 bg-gray-200 flex justify-around items-center">
        <p
          className="text-gray-800 text-sm sm:text-base cursor-pointer hover:text-[#2164E8]"
          onClick={() => window.open("https://swc.iitg.ac.in/", "_blank")}
        >
          Built with heart and soul by{" "}
          <span className="font-medium">Team SWC</span>
        </p>
      </div>
    </div>
  );
};

export default Footer;
