import React, { useRef } from "react";
import iitglogo from "../../../assets/pics/iitglogo.png";
import { useNavigate } from "react-router-dom";
import { resetPassword, sendResetPasswordLink } from "../../../api/studentApi";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import showToast, { showError } from "../../../utils/showToast";

const PasswordReset = () => {
  const navigate = useNavigate();
  const emailRef = useRef();

    const handleSubmit = async (event)=>{
        event.preventDefault();
        try{
            showToast({
                type:"loading",
                msg:"Sending reset password link!"
            })
            const res = await sendResetPasswordLink(emailRef.current.value);
            showToast({
                type:"success",
                msg:"Reset password link sent to registered email"
            })
            navigate("resetlink")
        }catch(err){
            showError(err);

        }
    }
  
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <>
       <div className="w-full relative h-screen flex py-8 flex-col items-center justify-center text-sm bg-slate-200 bg-img">
        <div className="whiteout z-0"></div>
        <Helmet>
          <title>Password Reset | Placement Portal</title>
          {isPortrait && <meta name="viewport" content="width=900" />}
        </Helmet>
        <div className="w-[400px] h-[400px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
          <form
            className="w-full h-full flex flex-col items-start justify-evenly"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col items-start justify-start ml-10">
              <div className="w-14 h-14 mb-2 mt-2 mx-[130px]">
                <img src={iitglogo} alt="" />
              </div>
              <div className="text-xl font-semibold mt-2 mx-[90px]">
                Password Reset
              </div>
            </div>
            <div className="ml-10">
              <label className="block pb-1 font-semibold">
                Registered Email ID
              </label>
              <input
                type="email"
                name="email"
                className="px-2 rounded border border-slate-500 w-80 h-8 block"
                placeholder="example.id@example.com"
                ref={emailRef}
                required
                // {...register('password')}
              />
              {/* <span className='text-xs mt-3 block font-normal text-[#2164E8] cursor-pointer'>Please enter a valid registered email ID.</span> */}
            </div>
            <div className="z-10">
              <p className="text-xs mt-2 block font-normal ml-10 mr-10">
                We’ll send a link to your registered email ID to reset your
                password.{" "}
              </p>
            </div>

            <div className="ml-10 mr-10 flex flex-row justify-between w-80 items-end">
              <button className="bg-blue-700 border rounded-sm px-5 py-1 text-white ml-60">
                Continue
              </button>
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

export default PasswordReset;
