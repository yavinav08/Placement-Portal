import React, { useEffect, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import iitglogo from "../../../../../assets/pics/iitglogo.png";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Validators } from "../../../../../utils/validate";
// import { Validators } from '../../../utils/validate';
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
// import ProgressBar from "../../../components/global/ProgressBar/ProgressBar";
import {
  createJAFAction,
  getJAFAction,
  updateJAFAction,
} from "../../../../../redux/slices/jafData/jafActions";
import "../../../../Auth/Register/ProgressBar.css";
import { useDispatch, useSelector } from "react-redux";
import { EditorState, ContentState, convertToRaw } from "draft-js";
import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import { setBondContract } from "../../../../../redux/slices/jafData/jafSlice";
import { BACKEND_API } from "../../../../../api";

const BondContract = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const bond_details = useSelector((state) => state.jaf.jafData?.bond_details);
  const jafData = useSelector((state) => state.jaf.jafData);

  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const [updatedData, setUpdatedData] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    if (bond_details) {
      //Settting initial state

      if (bond_details?.bond_details) {
        const contentBlock = htmlToDraft(bond_details.bond_details);
        if (contentBlock) {
          const contentState = ContentState.createFromBlockArray(
            contentBlock.contentBlocks
          );
          const editorState = EditorState.createWithContent(contentState);
          setEditorState(editorState);
        }
      }
    }
  }, [bond_details]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setBondContract(updatedData));
    dispatch(
      updateJAFAction(
        {
          bond_details: { ...bond_details, ...updatedData },
          is_bond_contract_done: true,
        },
        !!updatedData.bond_document
      )
    );
    navigate("../additional/");
  };

  const handleChange = (event) => {
    setUpdatedData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleChangeDescription = (e) => {
    setEditorState(e);
    setUpdatedData((prev) => ({
      ...prev,
      bond_details: draftToHtml(convertToRaw(e.getCurrentContent())),
    }));
  };

  const changeHandler = (event) => {
    if (event.target.files[0].size < 10000000) {
      setSelectedFile(event.target.files[0]);
      setUpdatedData((prev) => ({
        ...prev,
        bond_document: event.target.files[0],
      }));
    } else {
      alert("File size is too large");
    }
  };

  return (
    <>
      <div className="flex flex-col">
        <div className="w-full my-4 max-w-[1129px] grid  text-sm bg-white ">
          <form onSubmit={handleSubmit} className="w-full h-full grid px-8">
            <div className="w-full flex flex-row py-4">
              <div className="font-bold text-sm mt-2">
                {" "}
                Details for job designation of: {jafData?.job_designation}
              </div>
            </div>
            <div className="flex ">
              <div className="">
                <div className="flex flex-row mb-2">
                  <div className="font-bold">Bond Document</div>
                  <div className="text-gray-500 ml-1 ">
                    (PDF only,File size limit : 1MB)
                  </div>
                </div>
                <div className="mt-4">
                  <input
                    type="file"
                    name="file"
                    onChange={changeHandler}
                    id="file-upload"
                    hidden
                  />
                  <label
                    htmlFor="file-upload"
                    className={
                      "inline-flex items-center px-4 pl-5 py-2 gap-4 rounded border border-slate-500 cursor-pointer"
                    }
                  >
                    <svg
                      width="13"
                      height="16"
                      viewBox="0 0 13 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1.5 0C1.08579 0 0.75 0.335786 0.75 0.75C0.75 1.16421 1.08579 1.5 1.5 1.5H12C12.4142 1.5 12.75 1.16421 12.75 0.75C12.75 0.335786 12.4142 0 12 0H1.5ZM7.49626 15.3493C7.4466 15.7154 7.13281 15.9976 6.75311 15.9976C6.3389 15.9976 6.00311 15.6618 6.00311 15.2476L6.00249 5.05856L3.02995 8.02601L2.94578 8.09856C2.65202 8.31621 2.23537 8.29171 1.96929 8.02525C1.67661 7.73215 1.67695 7.25728 1.97005 6.96459L6.25962 2.67989C6.33377 2.61512 6.42089 2.56485 6.5169 2.53385L6.59777 2.51072C6.64749 2.50019 6.69837 2.4947 6.74849 2.4947L6.80855 2.49661L6.87781 2.50451L6.99828 2.53462L7.08947 2.57254L7.12589 2.59371L7.21685 2.6523L7.28752 2.71481L11.5303 6.96546L11.6029 7.04964C11.8205 7.34345 11.7959 7.7601 11.5294 8.02612L11.4452 8.09866C11.1514 8.31624 10.7347 8.29165 10.4687 8.02514L7.50249 5.05456L7.50311 15.2476L7.49626 15.3493Z"
                        fill="#212121"
                      />
                    </svg>

                    <span>Upload</span>
                  </label>
                  {!!selectedFile ? (
                    <p className="mt-3 w-64 text-blue-700 italic">
                      Uploaded File: {selectedFile.name}
                    </p>
                  ) : (
                    <p></p>
                  )}
                  {jafData?.bond_details?.bond_document && (
                    <a
                      href={`${jafData?.bond_details?.bond_document}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 font-normal mt-2 block cursor-pointer"
                    >
                      View Uploaded File
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col mt-4">
              <div className="flex ">
                <p>Bond Duration</p>
              </div>
              <div className="flex flex-row">
                <div>
                  <InputField
                    key={2}
                    value={bond_details?.bond_duration_years}
                    // isRequired={true}
                    placeholder={"0 years"}
                    type={"number"}
                    // validators={[
                    //   {
                    //     check: Validators.required,
                    //     message: "This field is required",
                    //   },
                    // ]}
                    onEventChange={handleChange}
                    name="bond_duration_years"
                    classNameDiv="mt-2"
                    classNameError="block text-red-500"
                    classNameInput="w-full rounded border border-slate-500 max-w-5xl h-10 focus:outline-none focus: border-slate-500 px-2"
                    classNameLabel="font-semibold block pb-1"
                  />
                </div>
                <div className="flex flex-col ml-6 items-center">
                  {/* <div className="font-bold text-sm mt-2 invisible">
                        gbvrfg
                    </div> */}
                  <InputField
                    key={3}
                    value={bond_details?.bond_duration_months}
                    // isRequired={true}
                    placeholder={"0 months"}
                    type={"number"}
                    // validators={[
                    //   {
                    //     check: Validators.required,
                    //     message: "This field is required",
                    //   },
                    // ]}
                    name="bond_duration_months"
                    onEventChange={handleChange}
                    classNameDiv="mt-2"
                    classNameError="block text-red-500"
                    classNameInput="w-full rounded border border-slate-500 max-w-5xl h-10 focus:outline-none focus: border-slate-500 px-2"
                    classNameLabel="font-semibold block pb-1"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col mt-4">
              <div className="font-semibold mb-1">Bond Details</div>
              <div className="flex-1">
                <Editor
                  wrapperClassName="w-full border-solid border-2  min-h-[150px] max-h-[300px] max-w-2xl  rounded-md"
                  editorClassName="mx-2 max-h-[150px]"
                  toolbarClassName="mb-1"
                  placeholder={"Enter bond details"}
                  editorState={editorState}
                  value={""}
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
                  name="bond_details"
                  onEditorStateChange={handleChangeDescription}
                />
              </div>
            </div>
            <div className="flex items-center justify-between  w-full h-full mb-10">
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
    </>
  );
};
export default BondContract;
