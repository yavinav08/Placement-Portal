import React from "react";
import iitglogo from "../../../assets/pics/iitglogo.png";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";

const ResetLink = () => {
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <>
       <div className="w-full relative h-screen flex py-8 flex-col items-center justify-center text-sm bg-slate-200 bg-img">
      <div className="whiteout"></div>
        <Helmet>
          <title>Password Reset Link | Placement Portal</title>
          {isPortrait && <meta name="viewport" content="width=900" />}
        </Helmet>
        <div className="w-[400px] h-[316px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
          <form className="w-full h-full flex flex-col items-start justify-evenly">
            <div className="flex flex-col items-start justify-start ml-10">
              <div className="w-14 h-14 mb-2 mt-2 mx-[130px]">
                <img src={iitglogo} alt="" />
              </div>
              <div className="text-3xl font-semibold mt-2 mx-[60px]">
                Reset Link Sent!
              </div>
            </div>
            <div>
              <p className="text-xs mt-2 block font-normal ml-10 mr-10">
                A link to reset your password has been sent to your registered
                email ID. Open the link to continue resetting your password.
              </p>
            </div>
          </form>
        </div>
        <div className="w-[400px] bg-white h-12 pl-10 shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] flex items-center z-10">
          <span>Need help? </span>
          <a href="mailto:placement@iitg.ac.in">
            <span className="pl-1 text-[#2164E8] cursor-pointer">
              {" "}
              Contact us
            </span>
          </a>
        </div>
      </div>
    </>
  );
};

export default ResetLink;
