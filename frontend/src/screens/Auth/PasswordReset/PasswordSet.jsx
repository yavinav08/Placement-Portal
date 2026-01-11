import React from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";

const PasswordSet = () => {
  const navigate = useNavigate();
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <>
       <div className="w-full relative h-screen flex py-8 flex-col items-center justify-center text-sm bg-slate-200 bg-img">
      <div className="whiteout"></div>
        <Helmet>
          <title>Programme Set | Placement Portal</title>
          {isPortrait && <meta name="viewport" content="width=900" />}
        </Helmet>
        <div className="w-[480px] h-[164px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
          <form className="w-full h-full flex flex-col items-start justify-evenly">
            <div className="flex flex-col items-start justify-start ml-8">
              <div className="text-3xl font-semibold mt-2 mx-[8px]">
                New password set
              </div>
            </div>
            <div>
              <p className="text-sm mt-2 block font-normal ml-10 mr-10">
                Your new password has been set. You will be redirected to the
                login page once you click OK.
              </p>
            </div>
            <div className="ml-10 mr-10 flex flex-row justify-between w-100 items-end">
              <button
                className="bg-blue-700 w-[61px] border rounded-sm px-5 py-1 text-white ml-80"
                onClick={() => navigate("/login/recruiter/passwordset")}
              >
                OK
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default PasswordSet;
