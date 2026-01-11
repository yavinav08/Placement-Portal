import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import { Editor } from "react-draft-wysiwyg";
import { EditorState, ContentState, convertToRaw } from "draft-js";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { useNavigate, useParams } from "react-router-dom";
import { Validators } from "../../../../../utils/validate";
import { useDispatch, useSelector } from "react-redux";
import "../../../../Auth/Register/ProgressBar.css";
import {
  createJAFAction,
  getJAFAction,
  updateJAFAction,
} from "../../../../../redux/slices/jafData/jafActions";
import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import {
  setLoading,
  updateJAF,
} from "../../../../../redux/slices/jafData/jafSlice";
import showToast, { showError } from "../../../../../utils/showToast";
import jafApi from "../../../../../api/jaf";
import { BACKEND_API } from "../../../../../api";
import ConfirmJAFModal from "../JAFConfirmModal";

const JobDetails = () => {
  const navigate = useNavigate();

  const jafData = useSelector((state) => state.jaf.jafData);

  const editable = jafData?.status !== "Approved";

  const dispatch = useDispatch();

  const [textDesc, setTextDesc] = useState(true);
  const [pdfDesc, setPdfDesc] = useState(false);
  const [buttonStyle, setButtonStyle] = useState(
    "mt-4 bg-gray-400 border rounded-sm px-5 py-2 text-gray-600 cursor-pointer font-semibold"
  );
  const [selectedFile, setSelectedFile] = useState(null);
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const [isFilePicked, setIsFilePicked] = useState(false);
  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [updatedData, setUpdatedData] = useState({});
  const inputRef = useRef();

  const createJAF = async (jafData, IsformData = false) => {
    dispatch(setLoading());
    try {
      let data = jafData;
      if (IsformData) {
        const formData = new FormData();
        for (let [k, v] of Object.entries(jafData)) {
          if (!v) formData.append(k, "");
          else formData.append(k, v);
        }
      }
      const res = await jafApi.createJAF(data, IsformData);
      dispatch(updateJAF(res.data.data));
      showToast({
        msg: "Job Application Created",
        type: "success",
      });
      dispatch(setLoading());
      navigate("../jobform/edit/" + res.data.data._id + "/eligibility");
    } catch (err) {
      setOpenModal(false);
      dispatch(setLoading());
      showError(err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatedData["is_job_details_done"] = true;
    if (jafData?._id) {
      dispatch(
        updateJAFAction(updatedData, !!updatedData.job_description_file)
      );
      navigate("../eligibility");
    } else setOpenModal(true);
  };

  const handleCreate = () => {
    updatedData["is_job_details_done"] = true;
    showToast({ msg: "Creating JAF..", type: "loading" });
    createJAF(updatedData, !!updatedData.job_description_file);
  };

  const handleNameChange = (e) => {
    setUpdatedData((prev) => ({
      ...prev,
      job_designation: e,
    }));
  };
  const handlePlaceChange = (e) => {
    setUpdatedData((prev) => ({
      ...prev,
      place_of_posting: e,
    }));
  };

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleDateOfJoiningChange = (e) => {
    setUpdatedData((prev) => ({
      ...prev,
      data_of_joining: e,
    }));
  };
  const dateOfJoining = jafData?.data_of_joining ? formatDate(new Date(jafData?.data_of_joining)) : '';

  const handleOpeningsChange = (e) => {
    setUpdatedData((prev) => ({
      ...prev,
      num_openings: e,
    }));
  };

  const changeHandler = (event) => {
    if (event.target.files[0].size < 10000000) {
      setSelectedFile(event.target.files[0]);
      setIsFilePicked(true);
      setUpdatedData((prev) => ({
        ...prev,
        job_description_file: event.target.files[0],
        job_description: null,
      }));
      setEditorState(EditorState.createEmpty());
    } else {
      alert("File size is too large");
    }
  };

  const handleDescriptionChange = (e) => {
    setEditorState(e);

    setUpdatedData((prev) => ({
      ...prev,
      job_description: draftToHtml(convertToRaw(e.getCurrentContent())),
    }));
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
      setUpdatedData((prev) => ({
        ...prev,
        job_description_file: null,
      }));
    } else {
      setButtonStyle(
        "mt-4 bg-blue-700 border rounded-sm px-5 py-2 text-white cursor-pointer"
      );
      setTextDesc(false);
      setPdfDesc(true);
      setEditorState(EditorState.createEmpty());
    }
  };

  useEffect(() => {
    if (jafData) {
      //Settting initial state
      const isTextDesc = !!(
        jafData?.job_description && !jafData?.job_description_file
      );
      const isPdfDesc = !!(
        !jafData?.job_description && jafData?.job_description_file
      );
      setTextDesc(isTextDesc);
      setPdfDesc(isPdfDesc);
      if (isPdfDesc) {
        setButtonStyle(
          "mt-4 bg-blue-700 border rounded-sm px-5 py-2 text-white cursor-pointer"
        );
      }
      if (jafData?.job_description) {
        const contentBlock = htmlToDraft(jafData.job_description);
        if (contentBlock) {
          const contentState = ContentState.createFromBlockArray(
            contentBlock.contentBlocks
          );
          const editorState = EditorState.createWithContent(contentState);
          setEditorState(editorState);
        }
      }

      if (!(isPdfDesc || isTextDesc)) {
        setTextDesc(true);
        setPdfDesc(false);
      }
    }
  }, [jafData]);

  return (
    <>
      <div className="flex  flex-col ">
        <div className="w-full max-w-[1129px] my-4  grid  text-sm bg-white ">
          <form onSubmit={handleSubmit} className="w-full h-full grid px-8">
            <div className="w-full flex flex-col py-4">
              <div className="font-bold text-sm mt-2">
                Job Designation <span className="text-red-500"> *</span>
              </div>
              <InputField
                key={2}
                isRequired={true}
                extraProps={{
                  defaultValue: jafData?.job_designation,
                }}
                disabled={!editable}
                placeholder={"Describe the job in short"}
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
                classNameInput="w-full rounded border border-slate-500 max-w-[560px] h-10 focus:outline-none focus: border-slate-500 px-2"
                classNameLabel="font-semibold block pb-1"
              />
            </div>
            
            <div className="items-start mt-2">
              <div className="w-auto">
                <div className="items-start ">
                  <div className="font-semibold mb-1">
                    Job Description<span className="text-red-500"> *</span>
                  </div>
                  <div className="w-auto">
                    <div className="flex flex-row gap-8 mt-4">
                      <input
                        type="radio"
                        value="descriptionText"
                        name="description"
                        checked={textDesc}
                        disabled={!editable}
                        onChange={handleDesctypeChange}
                        required={textDesc}
                      />
                      <div className="flex-1 ">
                        <Editor
                          wrapperClassName="w-full border-solid border-2  min-h-[150px] max-h-[300px] max-w-lg  rounded-md"
                          editorClassName="m-2 max-h-[150px]"
                          toolbarClassName="mb-1"
                          placeholder={"Enter Job Description"}
                          //defaultContentState={jafData?.job_description}
                          editorState={editorState}
                          value={"123"}
                          toolbar={{
                            options: ["inline", "list"],
                            inline: {
                              options: ["bold", "italic", "underline"],
                            },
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
                          disabled={!editable || !textDesc}
                          onEditorStateChange={handleDescriptionChange}
                        />
                      </div>
                    </div>
                    <div className="font-semibold my-3">OR</div>
                    <div className="flex flex-row mt-4 gap-8">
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
                      <div className="">
                        <div className="flex flex-row mb-2">
                          <div className="font-bold">Upload PDF</div>
                          <div className="text-gray-500 ml-1 ">
                            (File size Limit : 10MB)
                          </div>
                        </div>
                        <div className="mt-5">
                          <input
                            type="file"
                            name="file"
                            onChange={changeHandler}
                            disabled={!pdfDesc}
                            id="file-upload"
                            hidden
                          />
                          <label
                            htmlFor="file-upload"
                            className={buttonStyle}
                            ref={inputRef}
                          >
                            {" "}
                            Upload{" "}
                          </label>
                          {pdfDesc && jafData?.job_description_file && (
                            <a
                              href={`${jafData?.job_description_file}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-700 font-normal mt-2 block"
                            >
                              View Uploaded File
                            </a>
                          )}
                          {isFilePicked ? (
                            <p className="mt-3 w-64">
                              Uploaded File: {selectedFile.name}
                            </p>
                          ) : (
                            <p></p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full flex flex-col mt-8">
                  <div className="font-bold text-sm ">
                    Place of Posting <span className="text-red-500"> *</span>
                  </div>
                  <InputField
                    key={2}
                    isRequired={true}
                    extraProps={{
                      defaultValue: jafData?.place_of_posting, //
                    }}
                    disabled={!editable}
                    placeholder={"Mention the Place of Posting"}
                    type={"text"}
                    validators={[
                      {
                        check: Validators.required,
                        message: "This field is required",
                      },
                    ]}
                    onChange={handlePlaceChange}
                    classNameDiv="mt-5"
                    classNameError="block text-red-500"
                    classNameInput="w-full rounded border border-slate-500 max-w-[560px] h-10 focus:outline-none focus: border-slate-500 px-2"
                    classNameLabel="font-semibold block pb-1"
                    />
                </div>

                <div className="w-full flex flex-col mt-6">
                  <div className="font-bold text-sm">
                    Date of Joining
                  </div>
                  <div className="flex flex-row">
                    <InputField
                      key={3}
                      value={dateOfJoining}
                      isRequired={false}
                      placeholder={"Enter Date of Joining"}
                      type={"date"}
                      extraProps={{
                        defaultValue: dateOfJoining,
                      }}
                      disabled={!editable}
                      onChange={handleDateOfJoiningChange}
                      classNameDiv="mt-5"
                      classNameError="block text-red-500"
                      classNameInput="w-full px-2 rounded border border-slate-500 w-[300px] h-10 focus:outline-none focus: border-slate-500 px-2"
                      classNameLabel="font-semibold block pb-1"
                    />
                  </div>
                </div>

                <div className="w-full flex flex-col mt-6">
                  <div className="font-bold text-sm">
                      Expected number of Recruitments
                  </div>
                  <div className="flex flex-row">
                    <InputField
                      key={4}
                      // value={openings}
                      // label={"Expected number of recruitments"}
                      // isRequired={true}
                      placeholder={"Enter Expected number of recruitments"}
                      type={"number"}
                      extraProps={{
                        step: "1",
                        defaultValue: jafData?.num_openings,
                      }}
                      disabled={!editable}
                      onChange={handleOpeningsChange}
                      classNameDiv="mt-5"
                      classNameError="block text-red-500"
                      classNameInput="w-full px-2 rounded border border-slate-500 w-[300px] h-10 focus:outline-none focus: border-slate-500 px-2"
                      classNameLabel="font-semibold block pb-1"
                    />
                  </div>
                </div>
              </div>
            </div>
            {error && <p>{error}</p>}
            <div className="flex items-center justify-between  w-full h-full mb-10">
              <button
                type="Submit"
                className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
              >
                {jafData?._id?"Save and Next":"Create New JAF"}
                
              </button>
            </div>
          </form>
        </div>
      </div>
      <ConfirmJAFModal
        setOpenModal={setOpenModal}
        openModal={openModal}
        handleCreate={handleCreate}
        title="Confirm JAF"
      />
    </>
  );
};
export default JobDetails;
