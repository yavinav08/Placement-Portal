import React, { useEffect } from "react";
import iitglogo from "../../../assets/pics/iitglogo.png";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { loginRecruiter } from "../../../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../login.css";
const schema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().required(),
});

const LoginScreenRecruiter = () => {
  const [passwordtype, setPasswordType] = React.useState("password");
  const dispatch = useDispatch();
  const logedIn = useSelector((state) => state.authData.authData);
  const navigate = useNavigate();
  const { register, handleSubmit, errors } = useForm({
    resolver: yupResolver(schema),
  });

  const submitForm = (data) => {
    dispatch(loginRecruiter(data));
  };
  useEffect(() => {
    if (logedIn && logedIn.role) {
      navigate("/company");
    }
  }, [logedIn]);
  return (
    <div className="px-2 sm:px-8 relative w-full min-h-screen flex flex-col items-center justify-center text-sm bg-slate-200 bg-img">
      <div className="whiteout"></div>
      <div className="w-full sm:w-[430px] h-[430px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
        <form
          className="w-full h-full flex flex-col items-start justify-evenly px-8 sm:px-10 sm:pt-2 sm:pb-6"
          onSubmit={handleSubmit(submitForm)}
        >
          <div className="flex flex-col items-start justify-start w-full ">
            <div className="w-14 h-14 mb-1 mt-2">
              <img src={iitglogo} alt="" />
            </div>
            <div className="text-3xl font-semibold mt-2">Log In</div>
          </div>

          <div className="  w-full m-0">
            <label className="block pb-1 font-semibold">Email ID</label>
            <input
              type="text"
              name="email"
              className="px-2 rounded border border-slate-500 sm:w-[100%] w-full h-10"
              placeholder="Enter email ID"
              {...register("email")}
            />
          </div>
          <div className="  w-full ">
            <div className="flex relative justify-between  w-full">
              <label className="block pb-1 font-semibold ">Password</label>
              {passwordtype == "password" && (
                <svg
                  width="24"
                  height="24"
                  xmlns="http://www.w3.org/2000/svg"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  className="relative right-2 top-8 cursor-pointer"
                  onClick={() => setPasswordType("text")}
                >
                  <path d="M12.01 20c-5.065 0-9.586-4.211-12.01-8.424 2.418-4.103 6.943-7.576 12.01-7.576 5.135 0 9.635 3.453 11.999 7.564-2.241 4.43-6.726 8.436-11.999 8.436zm-10.842-8.416c.843 1.331 5.018 7.416 10.842 7.416 6.305 0 10.112-6.103 10.851-7.405-.772-1.198-4.606-6.595-10.851-6.595-6.116 0-10.025 5.355-10.842 6.584zm10.832-4.584c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5zm0 1c2.208 0 4 1.792 4 4s-1.792 4-4 4-4-1.792-4-4 1.792-4 4-4z" />
                </svg>
              )}
              {passwordtype == "text" && (
                <svg
                  width="24"
                  height="24"
                  xmlns="http://www.w3.org/2000/svg"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  className="relative right-2  top-8 cursor-pointer"
                  onClick={() => setPasswordType("password")}
                >
                  <path d="M8.137 15.147c-.71-.857-1.146-1.947-1.146-3.147 0-2.76 2.241-5 5-5 1.201 0 2.291.435 3.148 1.145l1.897-1.897c-1.441-.738-3.122-1.248-5.035-1.248-6.115 0-10.025 5.355-10.842 6.584.529.834 2.379 3.527 5.113 5.428l1.865-1.865zm6.294-6.294c-.673-.53-1.515-.853-2.44-.853-2.207 0-4 1.792-4 4 0 .923.324 1.765.854 2.439l5.586-5.586zm7.56-6.146l-19.292 19.293-.708-.707 3.548-3.548c-2.298-1.612-4.234-3.885-5.548-6.169 2.418-4.103 6.943-7.576 12.01-7.576 2.065 0 4.021.566 5.782 1.501l3.501-3.501.707.707zm-2.465 3.879l-.734.734c2.236 1.619 3.628 3.604 4.061 4.274-.739 1.303-4.546 7.406-10.852 7.406-1.425 0-2.749-.368-3.951-.938l-.748.748c1.475.742 3.057 1.19 4.699 1.19 5.274 0 9.758-4.006 11.999-8.436-1.087-1.891-2.63-3.637-4.474-4.978zm-3.535 5.414c0-.554-.113-1.082-.317-1.562l.734-.734c.361.69.583 1.464.583 2.296 0 2.759-2.24 5-5 5-.832 0-1.604-.223-2.295-.583l.734-.735c.48.204 1.007.318 1.561.318 2.208 0 4-1.792 4-4z" />
                </svg>
              )}
            </div>
            <input
              type={passwordtype}
              name="password"
              className=" pl-2 pr-10 rounded border border-slate-500 sm:w-[100%] w-full h-10 block  "
              placeholder="Enter Password"
              {...register("password")}
            />

            <span
              className="text-xs mt-3 block font-normal text-[#2164E8] cursor-pointer"
              onClick={() => navigate("/auth/login/recruiter/reset")}
            >
              Forgot Password?
            </span>
          </div>

          <div className=" flex flex-row justify-between sm:w-[100%] w-full items-center">
            <span
              className="block text-[#2164E8] cursor-pointer"
              onClick={() => navigate("/auth/register")}
            >
              <span className=" text-black">Don't have an account?</span> &nbsp;
              {/* <br /> */}
              <span className="">Sign Up</span>
            </span>
            <button className="bg-blue-700 border rounded-sm sm:px-5 py-1 text-white px-2 ">
              Log In
            </button>
          </div>
        </form>
      </div>
      <div className=" w-full sm:w-[430px] px-8 bg-white py-4  shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] flex items-center z-10">
        <span>Trouble logging in? </span>
        <a href="mailto:placement@iitg.ac.in">
          <span className="pl-1 text-[#2164E8] cursor-pointer">
            {" "}
            Contact us
          </span>
        </a>
      </div>
    </div>
  );
};

export default LoginScreenRecruiter;

{
  /* <InputField 
    label="Email ID"
    name="email"
    placeholder="Enter email ID"
    type="text"
    classNameInput="px-2 rounded border border-slate-500 w-80 h-8"
    classNameDiv="ml-10"
    classNameLabel="block pb-1 font-semibold"
    classNameError=""
    {...register('email')}
/>
<div>
    <InputField 
        label="Password"
        name="password"
        placeholder="Enter Password"
        type="text"
        classNameInput="px-2 rounded border border-slate-500 w-80 h-8"
        classNameDiv="ml-10"
        classNameLabel="block pb-1 font-semibold"
        classNameError=""
        {...register('password')}
    />
    <p className='text-xs mt-3 ml-10 block font-normal text-[#2164E8] cursor-pointer'>Forgot Password?</p>
</div> */
}

{
  /* <div className='ml-10'>
    <label className='block pb-1 font-semibold'>Email ID</label>
    <input 
        type="text" 
        name = "email"
        className='px-2 rounded border border-slate-500 w-80 h-8' 
        placeholder='Enter email ID'
        {...register('email')}
    />
</div>
<div className='ml-10'>
    <label className='block pb-1 font-semibold'>Password</label>
    <input 
        type="password"
        name="password"
        className='px-2 rounded border border-slate-500 w-80 h-8 block'
        placeholder='Enter Password'
        {...register('password')}
    />
    <span className='text-xs mt-3 block font-normal text-[#2164E8] cursor-pointer'>Forgot Password?</span>
</div> */
}
