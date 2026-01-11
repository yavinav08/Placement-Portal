import React, { useRef, useState } from "react";
import iitglogo from "../../../assets/pics/iitglogo.png";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "../../../api/studentApi";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";
import showToast, { showError } from "../../../utils/showToast";

const PasswordResetNew = () => {
  const navigate = useNavigate();
  const { email, token } = useParams();
  const passRef = useRef();
  const cnfPassRef = useRef();
  const [error, setError] = useState(null);

    const handleSubmit = async (event)=>{
        event.preventDefault();
        if(passRef.current.value !== cnfPassRef.current.value){
            setError("Password not matching");
            return;
        }
        try{
            showToast({
                type:"loading",
                msg:"Reset password in progress!"
            })
            const res = await resetPassword(email,token,passRef.current.value);
            showToast({
                type:"success",
                msg:"Password reset complete"
            })
            navigate("/auth/login/recruiter/passwordset")
        }catch(err){
            showError(err);
        }
       
      }

  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <>
       <div className="w-full relative h-screen flex py-8 flex-col items-center justify-center text-sm bg-slate-200 bg-img">
      <div className="whiteout"></div>
        <Helmet>
          <title>Programme List | Placement Portal</title>
          {isPortrait && <meta name="viewport" content="width=900" />}
        </Helmet>
        <div className="w-[400px] h-[430px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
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
              <label className="block pb-1 font-semibold">New Password</label>
              <input
                type="password"
                name="password"
                className="px-2 rounded border border-slate-500 w-80 h-8 block"
                placeholder="Enter new password"
                ref={passRef}
                required
                // {...register('password')}
              />
              {/* <span className='text-xs mt-3 block font-normal text-[#2164E8] cursor-pointer'>Please enter a valid registered email ID.</span> */}
            </div>
            <div className="ml-10">
              <label className="block pb-1 font-semibold">
                Confirm New Password
              </label>
              <input
                type="password"
                name="password"
                className="px-2 rounded border border-slate-500 w-80 h-8 block"
                placeholder="Re-enter new password"
                ref={cnfPassRef}
                required
                // {...register('password')}
              />
              {/* <span className='text-xs mt-3 block font-normal text-[#2164E8] cursor-pointer'>Please enter a valid registered email ID.</span> */}
              {error && (
                <span className="text-xs mt-3 block font-normal text-[#2164E8] cursor-pointer">
                  {error}
                </span>
              )}
            </div>
            <div className="ml-10 mr-10 flex flex-row justify-between w-100 items-end">
              <button className="bg-blue-700 w-[153px] border rounded-sm px-5 py-1 text-white ml-40">
                Set new password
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

export default PasswordResetNew;
