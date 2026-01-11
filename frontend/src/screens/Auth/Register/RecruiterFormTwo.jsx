import React, { useEffect, useState } from "react";
import InputField from "../../../components/global/input/CustomInput";
import iitglogo from "../../../assets/pics/iitglogo.png";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Link, useNavigate } from "react-router-dom";
import { Validators } from "../../../utils/validate";
import CustomSelect from "../../../components/global/CustomSelect/CustomSelectComponent";
import { useSelector, useDispatch } from "react-redux";
import { add } from "../../../redux/slices/authRegisterSlice";
import ProgressBar from "../../../components/global/ProgressBar/ProgressBar";
import "./ProgressBar.css";
import "../login.css";
import { ContentState, convertToRaw, EditorState } from "draft-js";
import htmlToDraft from "html-to-draftjs";
import draftToHtml from "draftjs-to-html";
import showToast from "../../../utils/showToast";
import { set } from "date-fns";
const RecruiterFormTwo = ({ goNext, setDescFile, goPrev, descFile }) => {
  const dispatch = useDispatch();
  const companyData = useSelector((state) => state.companyRegister.data);
  const navigate = useNavigate();
  const industryOptions = [
    { value: "Accounting", label: "Accounting" },
    { value: "Automotive", label: "Automotive" },
    { value: "Computer Software", label: "Computer Software" },
    { value: "Construction", label: "Construction" },
    { value: "Education Management", label: "Education Management" },
    { value: "Financial Services", label: "Financial Services" },
    { value: "Higher Education", label: "Higher Education" },
    { value: "Hospital & Health Care", label: "Hospital & Health Care" },
    { value: "Consulting", label: "Consulting" },
    {
      value: "Information Technology & Services",
      label: "Information Technology & Services",
    },
    { value: "Retail", label: "Retail" },
    { value: "Other", label: "Other" },
  ];
  const organisationOptions = [
    { value: "Start Up", label: "Start Up" },
    { value: "NGO", label: "NGO" },
    { value: "Government", label: "Government" },
    { value: "Private", label: "Private" },
    { value: "MNC", label: "MNC" },
    { value: "Other", label: "Other" },
  ];
  const [orgErr, setOrgErr] = useState(false);
  const [indErr, setIndErr] = useState(false);

  const regex = {
    email: new RegExp(
      "^(([^<>()\\[\\]\\\\.,;:\\s@]+(\\.[^<>()\\[\\]\\\\.,;:\\s@]+)*)|(.+))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$"
    ),
    number: new RegExp("^[0-9]+$"),
    url: new RegExp(`(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})[/\\w .-]*/?`),
  };


  const handleSubmit = (e) => {
    // console.log("Submit fired");
    if (orgType == null || industry == null || websiteErr) {
      if (orgType == null) {
        setOrgErr(true);
      }
      if (industry == null) {
        setIndErr(true);
      }
      showToast({ msg: "Please enter a valid website", type: "error" });
      e.preventDefault();
    } else {
      dispatch(
        add({
          company_name: companyname,
          company_desc: draftToHtml(
            convertToRaw(description.getCurrentContent())
          ),
          industry_sec: industry,
          organization_type: orgType,
          postal_address: address,
          website_url: website,
        })
      );
      setDescFile(selectedFile);
      goNext();
    }
  };

  const getEditorValue = () => {
    if (companyData.company_desc) {
      const contentBlock = htmlToDraft(companyData.company_desc);
      if (contentBlock) {
        const contentState = ContentState.createFromBlockArray(
          contentBlock.contentBlocks
        );
        const editorState = EditorState.createWithContent(contentState);
        return editorState;
      }
    }
    return EditorState.createEmpty();
  };

  const [companyname, setCompanyname] = useState(companyData.company_name);

  const [address, setAddress] = useState(companyData.postal_address);
  const [website, setWebsite] = useState(companyData.website_url);
  const [industry, setindustry] = useState(companyData.industry_sec);
  const [orgType, setOrgType] = useState(companyData.organization_type);
  const [description, setDescription] = useState(getEditorValue());
  const [textDesc, setTextDesc] = useState(true);
  const [pdfDesc, setPdfDesc] = useState(false);
  const [websiteErr, setWebsiteErr] = useState(false);

  const handleNameChange = (e) => {
    setCompanyname(e);
  };

  useEffect(() => {
    if (descFile) {
      setButtonStyle(
        "mt-4 bg-blue-700 border rounded-sm px-5 py-2 text-white cursor-pointer"
      );
      setPdfDesc(true);
      setTextDesc(false);
      setIsFilePicked(true);
      setDescription(EditorState.createEmpty());
    } else {
      setTextDesc(true);
      setPdfDesc(false);
      setButtonStyle(
        "mt-4 bg-gray-400 border rounded-sm px-5 py-2 text-gray-700 cursor-pointer"
      );
    }
  }, []);

  const handleAddressChange = (e) => {
    setAddress(e.target.value);
  };
  const handleWebsiteChange = (e) => {
    const result = regex.url.test(e);
    if (!result) {
      setWebsiteErr(true);
    } else {
      setWebsite(e);
      setWebsiteErr(false);
    }
  };
  const [buttonStyle, setButtonStyle] = useState(
    "mt-4 bg-gray-400 border rounded-sm px-5 py-2 text-gray-600 cursor-pointer font-semibold"
  );

  const handleDescriptionChange = (e) => {
    setDescription(e);
  };

  const handleDesctypeChange = (e) => {
    if (e.target.value === "descriptionText") {
      setTextDesc(true);
      setPdfDesc(false);
      setSelectedFile(null);
      setIsFilePicked(false);
      setButtonStyle(
        "mt-4 bg-gray-400 border rounded-sm px-5 py-2 text-gray-700 cursor-pointer"
      );
    } else {
      setButtonStyle(
        "mt-4 bg-blue-700 border rounded-sm px-5 py-2 text-white cursor-pointer"
      );
      //setDescription(EditorState.createEmpty())
      setTextDesc(false);
      setPdfDesc(true);
    }
  };

  const [selectedFile, setSelectedFile] = useState(descFile);
  const [isFilePicked, setIsFilePicked] = useState(false);

  // console.log(descFile);

  const changeHandler = (event) => {
    if (event.target.files[0].size < 10000000) {
      setSelectedFile(event.target.files[0]);
      setIsFilePicked(true);
    } else {
      alert("File size is too large");
    }
  };
  return (
    <div className="w-full relative min-h-screen grid place-items-center text-sm bg-img">
      <div className="whiteout"></div>
      <div className="w-[450px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white z-10">
        <form
          onSubmit={handleSubmit}
          className="w-full h-full grid place-items-center px-10 py-5 "
        >
          <div className="w-full flex flex-col items-center justify-start ">
            <div className="w-12 h-12 mb-1 mt-2">
              <img src={iitglogo} alt="" />
            </div>
            <div className="font-bold text-3xl mt-2">
              Recruiter Registration
            </div>
          </div>
          <div className="w-full mt-5 ">
            <div className="stepper-wrapper">
              <div className="stepper-item completed">
                <div className="step-counter"></div>
                <div className="step-name"></div>
              </div>
              <div className="stepper-item active">
                <div className="step-counter"></div>
                <div className="step-name w-20"> Company Information</div>
              </div>
              <div className="stepper-item">
                <div className="step-counter"></div>
                <div className="step-name"></div>
              </div>
            </div>
          </div>
          <div className="w-full ">
            <InputField
              key={2}
              value={companyname}
              label={"Company Name"}
              isRequired={true}
              placeholder={"Enter Company Name"}
              type={"text"}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
              ]}
              onChange={handleNameChange}
              classNameDiv="mt-5"
              classNameError="block text-red-500"
              classNameInput=" rounded border border-slate-500 w-[100%] h-10 focus:outline-none focus: border-slate-500 px-2"
              classNameLabel="font-semibold block pb-1"
            />
          </div>
          <div className="items-start mt-5 w-full">
            <div className="font-semibold mb-1 w-full">
              Company Description
            </div>
            <div className="w-full">
              <div className="flex flex-row w-full">
                <input
                  type="radio"
                  value="descriptionText"
                  name="description"
                  checked={textDesc}
                  onChange={handleDesctypeChange}
                  required={textDesc}
                />
                <div className="w-full">
                  <Editor
                    wrapperClassName="border border-slate-500 w-[90%] ml-4 rounded-md min-h-[150px] max-h-[300px] px-2"
                    editorClassName="max-h-[150px]"
                    toolbarClassName="mb-1"
                    placeholder={"Enter Company Description"}
                    editorState={description}
                    toolbar={{
                      options: ["inline", "list"],
                      inline: { options: ["bold", "italic", "underline"] },
                      list: {
                        inDropdown: false,
                        className: undefined,
                        component: undefined,
                        dropdownClassName: undefined,
                        options: ["ordered"],
                      },
                      textAlign: { inDropdown: true },
                      link: { inDropdown: true },
                      history: { inDropdown: true },
                    }}
                    disabled={!textDesc}
                    onEditorStateChange={handleDescriptionChange}
                  />
                </div>
              </div>
              <div className=" my-3 text-lg w-full text-center ">OR</div>
              <div className="w-full flex flex-row ">
                <div>
                  <input
                    type="radio"
                    value="pdf"
                    name="pdf"
                    checked={pdfDesc}
                    onChange={handleDesctypeChange}
                    required={pdfDesc}
                  />
                </div>
                <div className="ml-4">
                  <div className="flex flex-row mb-2">
                    <div className="font-bold">Upload File</div>
                    <div className="text-gray-500 ml-1 ">
                      (File size Limit : 10MB)
                    </div>
                  </div>
                  <div className="mt-5">
                    <input
                      type="file"
                      name="file"
                      accept=".pdf"
                      onChange={changeHandler}
                      disabled={!pdfDesc}
                      id="file-upload"
                      hidden
                    />
                    <label htmlFor="file-upload" className={buttonStyle}>
                      {" "}
                      Upload{" "}
                    </label>
                    {isFilePicked ? (
                      <p className="mt-3 w-64">
                        Uploaded File: {selectedFile.name}
                      </p>
                    ) : (
                      <p></p>
                    )}
                  </div>
                  {/* <label class="block">
                                <span class="sr-only">Choose profile photo</span>
                                <input type="file" onChange={changeHandler} disabled={!pdfDesc} class="block w-full text-sm text-slate-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-sm file:border-0
                                file:text-sm file:font-semibold
                                file:bg-blue-700 file:text-white
                                hover:file:bg-blue-900
                                "/> 
                                </label> */}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-8 w-full">
            <div>
              <CustomSelect
                selectClassName="w-44 "
                isLabel={true}
                labelClassName="font-semibold block pb-1"
                label="Industry Sector"
                options={industryOptions}
                onChange={setindustry}
                isRequired={true}
                value={industryOptions.find((el) => el.value === industry)}
              />
              {indErr ? (
                <label className="text-red-500">This field is required</label>
              ) : (
                <></>
              )}
            </div>
            <div>
              <CustomSelect
                selectClassName="w-44"
                isLabel={true}
                labelClassName="font-semibold block pb-1"
                label="Organization Type"
                options={organisationOptions}
                onChange={setOrgType}
                isRequired={true}
                value={organisationOptions.find((el) => el.value === orgType)}
              />
              {orgErr ? (
                <label className="text-red-500">This field is required</label>
              ) : (
                <></>
              )}
            </div>
          </div>
          <div className="mt-5 w-full mb-2">
            <div className="font-semibold mb-1">
              Postal Address <span className="text-red-500"> *</span>
            </div>
            <textarea
              name=""
              id=""
              rows="3"
              className="outline-0 border border-slate-500 rounded-md p-2 resize-none w-[100%]"
              value={address}
              onChange={handleAddressChange}
              required
            ></textarea>
          </div>
          <div className="w-full">
            <InputField
              key={4}
              isRequired={true}
              value={website}
              label={"Website"}
              placeholder={"Enter website link"}
              type={"text"}
              validators={[
                {
                  check: Validators.required,
                  message: "This field is required",
                },
                {
                  check: Validators.url,
                  message: "Please enter a valid url",
                },
              ]}
              onChange={handleWebsiteChange}
              classNameDiv="mb-12"
              classNameError="block text-red-500"
              classNameInput="px-2 rounded border border-slate-500 w-[100%] h-10 focus:outline-none focus:border-slate-500 px-2"
              classNameLabel="font-semibold block pb-1"
            />
          </div>
          <div className="flex items-center justify-between  w-full  mb-2">
            <button
              className="text-slate-500 font-semibold"
              onClick={() => goPrev()}
              type="button"
            >
              Previous Step
            </button>

            <button
              type="Submit"
              className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
            >
              Save and Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default RecruiterFormTwo;
