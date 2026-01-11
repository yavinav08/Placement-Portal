import React from "react";
import { useState } from "react";
import InputField from "../../../components/global/input/CustomInput";
import { Validators } from "../../../utils/validate";
import iitglogo from "../../../assets/pics/iitglogo.png";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { add } from "../../../redux/slices/authRegisterSlice";
import "./ProgressBar.css";
import "../login.css";
import IntlTelInput from 'react-intl-tel-input';
import 'react-intl-tel-input/dist/main.css';
import "./ContactForm.css";
import showToast from "../../../utils/showToast";
import { el } from "date-fns/locale";

const RecruiterFormThree = ({ goNext, goPrev }) => {
  const dispatch = useDispatch();
  const companyData = useSelector((state) => state.companyRegister.data);
  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstAlterErr && !secondAlterErr) {

      dispatch(
        add({
          F_name: firstName,
          F_email: firstEmail,
          F_contact_num: firstAlter,
          F_code: firstAlterCode,
          F_ISO : firstIsoCode,
          S_name: secondName,
          S_email: secondEmail,
          S_contact_num: secondAlter,
          S_code: secondAlterCode,
          S_ISO : secondIsoCode,
        })
      );
      goNext();
    }else if (firstAlterErr){
      showToast({ msg: "Please enter a valid contact number for the first contact person", type: "error" });
    }else {
      showToast({ msg: "Please enter a valid contact number for the second contact person", type: "error" });
    }
  };


  const [firstName, setFirstName] = useState(companyData.F_name);
  const [firstEmail, setFirstEmail] = useState(companyData.F_email);
  const [firstAlter, setFirstAlter] = useState(companyData.F_contact_num);
  const [firstAlterCode, setFirstAlterCode] = useState(companyData.F_code? companyData.F_code : '91');
  const [firstIsoCode, setFirstIsoCode] = useState(companyData.F_ISO? companyData.F_ISO : 'in');
  const [secondIsoCode, setSecondIsoCode] = useState(companyData.S_ISO? companyData.S_ISO : 'in');
  const [firstAlterErr, setFirstAlterErr] = useState(false);

  const onChangeFirstName = (val) => {
    setFirstName(val);
  };
  const onChangeFirstEmail = (val) => {
    setFirstEmail(val);
  };


  // const handlePhoneChange = (status, phoneNumber, country) => {
  //   setFirstAlter(phoneNumber);
  //   console.log({status, phoneNumber, country});
  // };

  const [secondName, setSecondName] = useState(companyData.S_name);
  const [secondEmail, setSecondEmail] = useState(companyData.S_email);
  const [secondAlter, setSecondAlter] = useState(companyData.S_contact_num);
  const [secondAlterErr, setSecondAlterErr] = useState(false);
  const [secondAlterCode, setSecondAlterCode] = useState(companyData.S_code? companyData.S_code : '91');


  const onChangeSecondEmail = (val) => {
    setSecondEmail(val);
  };
  const onChangeSecondName = (val) => {
    setSecondName(val);
  };
  // const onChangeSecondAlter = (val) => {
  //   setSecondAlter(val);
  // };

  const inputsFirst = [
    {
      id: 1,
      value: firstName,
      label: "Full Name",
      isRequired: true,
      placeholder: "Enter Full Name",
      type: "text",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
      ],
      onChange: onChangeFirstName,
    },
    {
      id: 2,
      value: firstEmail,
      label: "Email ID",
      isRequired: true,
      placeholder: "Enter email ID",
      type: "email",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
        {
          check: Validators.email,
          message: "Enter a valid email ID",
        },
      ],
      onChange: onChangeFirstEmail,
    },
    // {
    //   id: 3,
    //   value: firstAlter,
    //   label: "Contact No",
    //   isRequired: true,
    //   placeholder: "Enter Phone number",
    //   type: "number",
    //   validators: [
    //     {
    //       check: Validators.required,
    //       message: "This field is required",
    //     },
    //     {
    //       check: Validators.number,
    //       message: "Enter a valid phone number",
    //     },
    //   ],
    //   onChange: onChangeFirstAlter,
    // },
  ];

  const inputsSecond = [
    {
      id: 1,
      value: secondName,
      label: "Full Name",
      isRequired: true,
      placeholder: "Enter Full Name",
      type: "text",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
      ],
      onChange: onChangeSecondName,
    },
    {
      id: 2,
      value: secondEmail,
      label: "Email ID",
      isRequired: true,
      placeholder: "Enter email ID",
      type: "email",
      validators: [
        {
          check: Validators.required,
          message: "This field is required",
        },
        {
          check: Validators.email,
          message: "Enter a valid email ID",
        },
      ],
      onChange: onChangeSecondEmail,
    },
    // {
    //   id: 3,
    //   value: secondAlter,
    //   label: "Contact No",
    //   placeholder: "Enter Phone number",
    //   type: "number",
    //   isRequired: true,
    //   validators: [
    //     {
    //       check: Validators.required,
    //       message: "This field is required",
    //     },
    //     {
    //       check: Validators.number,
    //       message: "Enter a valid phone number",
    //     },
    //   ],
    //   onChange: onChangeSecondAlter,
    // },
  ];
  
  return (
    <div className="w-full relative min-h-screen grid place-items-center text-sm bg-img">
      <div className="whiteout"></div>
      <div className="w-[450px] h-[900px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
        <form
          onSubmit={handleSubmit}
          className="w-full h-full grid place-items-center px-10"
        >
          <div className="w-full flex flex-col items-center justify-start">
            <div className="w-12 h-12 mb-2 mt-2">
              <img src={iitglogo} alt="" />
            </div>
            <div className="font-bold text-3xl mt-2">
              Recruiter Registration
            </div>
          </div>
          <div className="w-full">
            <div className="stepper-wrapper">
              <div className="stepper-item completed">
                <div className="step-counter"></div>
                <div className="step-name"></div>
              </div>
              <div className="stepper-item completed">
                <div className="step-counter"></div>
                <div className="step-name"></div>
              </div>
              <div className="stepper-item active">
                <div className="step-counter"></div>
                <div className="step-name">Point of Contact</div>
              </div>
            </div>
          </div>
          <div className="w-full">
            <h1 className="mb-2 text-base font-semibold text-emerald-600 w-full">
              1 Point of Contact
            </h1>
            {inputsFirst.map((e) => (
              <InputField
                key={e.id}
                isRequired={e.isRequired}
                value={e.value}
                label={e.label}
                placeholder={e.placeholder}
                type={e.type}
                validators={e.validators}
                onChange={e.onChange}
                classNameDiv="mb-4"
                classNameError="block text-red-500"
                classNameInput="px-2 rounded border border-slate-500 w-[100%] h-10 focus:outline-none focus: border-slate-500 px-2"
                classNameLabel="block pb-1"
              />
            ))}
            <div className="flex flex-col">
              <div className="block pb-1">
                Contact No.<span className="text-red-500"> *</span>
              </div>
              <IntlTelInput
                defaultCountry={firstIsoCode}
                preferredCountries={['in']}
                containerClassName="intl-tel-input tel-wrapper"
                inputClassName="form-control tel-input"
                value={firstAlter} 
                isRequired={true}
                separateDialCode={true}
                validators={[
                  {
                    check: Validators.phoneNumber,
                    message: "Enter valid phone number",
                  }
                ]}
                onPhoneNumberChange={(status, phoneNumber, country, dialCode) => {
                  setFirstAlter(phoneNumber);
                  if(status===false){
                    setFirstAlterErr(true);
                  }
                  else{
                    setFirstAlterErr(false);
                  }
                }}
                onSelectFlag={(currentNumber, selectedCountryData, fullNumber, isValid) => {
                  setFirstAlterCode(selectedCountryData.dialCode);
                  setFirstIsoCode(selectedCountryData.iso2);
                  console.log(firstAlterCode);
                }}
              />
              {firstAlterErr ? (<label className="block text-red-500">Enter a valid phone number</label>) : (<></>)}

            </div>
            
          </div>

          <div className="w-full">
            <h1 className="mb-2 text-base font-semibold text-emerald-600 w-full">
              2 Point of Contact (Preferably Head HR)
            </h1>
            {inputsSecond.map((e) => (
              <InputField
                key={e.id}
                value={e.value}
                isRequired={e.isRequired}
                label={e.label}
                placeholder={e.placeholder}
                type={e.type}
                validators={e.validators}
                onChange={e.onChange}
                classNameDiv="mb-4"
                classNameError="block text-red-500"
                classNameInput="px-2 rounded border border-slate-500 w-[100%] h-10 focus:outline-none focus: border-slate-500 px-2"
                classNameLabel="block pb-1"
              />
            ))}
            <div className="flex flex-col">
              <div className="block pb-1">
                Contact No.<span className="text-red-500"> *</span>
              </div>
              <IntlTelInput
                defaultCountry={secondIsoCode}
                preferredCountries={['in']}
                containerClassName="intl-tel-input tel-wrapper"
                inputClassName="form-control tel-input"
                value={secondAlter} 
                isRequired={true}
                separateDialCode={true}
                validators={[
                  {
                    check: Validators.required,
                    message: "This field is required",
                  }
                ]}
                onPhoneNumberChange={(status, phoneNumber, country, dialCode) => {
                  console.log(phoneNumber,status);
                  setSecondAlter(phoneNumber);
                  if(status===false){
                    setSecondAlterErr(true);
                  }
                  else{
                    setSecondAlterErr(false);
                  }
                }}
                onSelectFlag={(currentNumber, selectedCountryData, fullNumber, isValid) => {
                  setSecondAlterCode(selectedCountryData.dialCode);
                  setSecondIsoCode(selectedCountryData.iso2);
                }}
              />
              {secondAlterErr ? (<label className="block text-red-500">Enter a valid phone number</label>) : (<></>)}

            </div>
          </div>
            
          <div className="flex items-center justify-between  w-full h-full mb-2">
            <button
              className="text-slate-500 font-semibold"
              onClick={() => goPrev()}
              type="button"
            >
              Previous Step
            </button>

            <button
              type="submit"
              className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
            >
              Go to Preview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecruiterFormThree;
