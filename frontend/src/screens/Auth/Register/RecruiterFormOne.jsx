import React from "react";
import { useState } from "react";
import InputField from "../../../components/global/input/CustomInput";
import { Validators } from "../../../utils/validate";
import iitglogo from "../../../assets/pics/iitglogo.png";
import { Link, useNavigate } from "react-router-dom";
import ProgressBar from "../../../components/global/ProgressBar/ProgressBar";
import { useSelector, useDispatch } from "react-redux";
import { add } from "../../../redux/slices/authRegisterSlice";
import "./ProgressBar.css";
import "../login.css";
const RecruiterFormOne = ({ goNext }) => {
  const dispatch = useDispatch();
  const companyData = useSelector((state) => state.companyRegister.data);
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === newPassword) {
      dispatch(add({ email, password }));
      goNext();
    } else {
      alert("Password does not match");
    }
  };

  const [email, setEmail] = useState(companyData.email);
  const [password, setPassword] = useState(companyData.password);
  const [newPassword, setNewPassword] = useState(companyData.password);

  const onChangeEmail = (val) => {
    setEmail(val);
  };
  const onChangePassword = (val) => {
    setPassword(val);
  };
  const onChangeNewPassword = (val) => {
    setNewPassword(val);
  };

  const inputs = [
    {
      id: 1,
      value: email,
      label: "Email ID",
      placeholder: "Enter Email ID",
      type: "email",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
        {
          check: Validators.email,
          message: "Please enter a valid Email ID",
        },
      ],
      onChange: onChangeEmail,
    },
    {
      id: 2,
      value: password,
      label: "Create Password",
      placeholder: "Enter Password",
      type: "password",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
      ],
      onChange: onChangePassword,
    },
    {
      id: 3,
      value: newPassword,
      label: "Re-enter Password",
      placeholder: "Enter Password",
      type: "password",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
      ],
      onChange: onChangeNewPassword,
    },
  ];

  return (
    <div className="w-full relative min-h-screen grid place-items-center text-sm bg-img">
      <div className="whiteout"></div>
      <div className="w-[450px] h-[600px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
        <form
          onSubmit={handleSubmit}
          className="w-full h-full grid place-items-center px-10 "
        >
          <div className="w-full flex flex-col items-center justify-start ">
            <div className="w-12 h-12 mb-1 mt-2 ">
              <img src={iitglogo} alt="" />
            </div>
            <div className="font-bold text-3xl mt-2 ">
              Recruiter Registration
            </div>
          </div>
          <div className="w-full">
            <div className="stepper-wrapper">
              <div className="stepper-item active">
                <div className="step-counter"></div>
                <div className="step-name"> Login Credentials</div>
              </div>
              <div className="stepper-item">
                <div className="step-counter"></div>
                <div className="step-name"></div>
              </div>
              <div className="stepper-item">
                <div className="step-counter"></div>
                <div className="step-name"></div>
              </div>
            </div>
          </div>
          <div className="w-full">
            {inputs.map((e) => (
              <InputField
                key={e.id}
                isRequired={true}
                value={e.value}
                label={e.label}
                placeholder={e.placeholder}
                type={e.type}
                validators={e.validators}
                onChange={e.onChange}
                classNameDiv="mb-4"
                classNameError="block text-red-500"
                classNameInput="rounded border border-slate-500 w-[100%] h-10 focus:outline-none focus: border-slate-500 px-2"
                classNameLabel="block pb-1"
              />
            ))}
          </div>

          <div className="flex items-center justify-end  w-full ">
            <button
              className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
              type="Submit"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecruiterFormOne;
