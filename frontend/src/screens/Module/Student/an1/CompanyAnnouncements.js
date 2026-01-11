import React, { useEffect, useRef, useState } from "react";
import InputField from "../../../../components/global/input/CustomInput";
import iitglogo from "../../../../assets/pics/iitglogo.png";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Link, useNavigate } from "react-router-dom";
import { Validators } from "../../../../utils/validate";
// import { Validators } from '../../../utils/validate';
import CustomSelect from "../../../../components/global/CustomSelect/CustomSelectComponent";
// import ProgressBar from "../../../components/global/ProgressBar/ProgressBar";
import "../../../Auth/Register/ProgressBar.css";
import Announcements from "../Announcements/Announcements";
import Creatable from "react-select/creatable";
import { setError } from "../../../../redux/slices/authSlice";
import { convertToRaw, EditorState } from "draft-js";
import draftToHtml from "draftjs-to-html";
import axios from "axios";
import { BACKEND_API, getEmailsAPI } from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import { Helmet } from "react-helmet";
import { useDispatch } from "react-redux";
import { announcementsActions } from "../../../../redux/slices/announcement/announcementSlice";
import CvVerifyModal from "../../Coordinator/Students/CvVerifyModal";

const CompanyAnnouncements = () => {
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async () => {
    // e.preventDefault();
    if (toEmails.length === 0) {
      setEmailError("Please Add emails");
      return;
    }

    if (!description) {
      setError("Description is required");
      return;
    }
    const data = new FormData();
    data.append("subject", subject);
    data.append("description", description);
    for (let i = 0; i < files.length; i++) {
      data.append("files", files[i]);
    }
    data.append("email_alias", toEmails);

    try {
      showToast({
        msg: "Creating announcement..",
        type: "loading",
        duration: 2000,
      });
      const res = await axios.post(`${BACKEND_API}/announcement`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      showToast({
        type: "success",
        msg: "Announcement Created!",
      });
      dispatch(announcementsActions.addAnnouncement(res.data.data));
      setDescription(null);
      setEditorState(EditorState.createEmpty());
      setSubject(null);
      setToEmails([]);
      setSelectedFiles([]);
      setEmailError(null);
      setError(null);
      subjectRef.current.value = null;
    } catch (err) {
      showError(err);
    }
  };

  const [subject, setSubject] = useState(null);
  const [toEmails, setToEmails] = useState([]);
  const [editorState, setEditorState] = useState(EditorState.createEmpty());
  const [emailError, setEmailError] = useState(null);
  const [description, setDescription] = useState(null);
  const [files, setSelectedFiles] = useState([]);
  const [error, setError] = useState(null);
  const subjectRef = useRef();
  const isValidNewOption = (inputValue, selectValue) => {
    const res = Validators.email(inputValue, "Incorrect email");

    return res?.error || true;
  };

  const handleChangeDescription = (e) => {
    setEditorState(e);
    setDescription(draftToHtml(convertToRaw(e.getCurrentContent())));
  };

  const formatCreate = (inputValue) => {
    return <p> Add Email: {inputValue}</p>;
  };

  const [emailOptions, setEmailOptions] = useState([]);

  const getEmailOptions = async () => {
    try {
      const res = await getEmailsAPI();
      setEmailOptions(
        res.data.data.map((el) => ({
          label: el.email,
          value: el.email,
        }))
      );
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getEmailOptions();
  }, []);

  return (
    <>
      <Helmet>
        <title>Coordinator Announcements | Placement Portal</title>
      </Helmet>
      <div className="flex flex-col">
        <div className="m-4 grid  text-sm bg-white ">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setOpenModal(!openModal);
            }}
            className="w-full h-full grid px-8"
          >
            <div className="w-full flex flex-col py-4">
              <div className="font-bold text-xl md:text-3xl mt-2">
                New Announcements
              </div>
            </div>
            <div className="flex flex-col w-1/2 min-w-[250px] gap-2">
              <div className="flex-grow">
                <label className="font-semibold block pb-1">
                  <div>
                    To<span className="text-red-600">*</span>
                  </div>
                </label>
                <Creatable
                  isMulti
                  isValidNewOption={isValidNewOption}
                  className="rounded h-10 focus:outline-none"
                  placeholder="Enter Emails"
                  noOptionsMessage={"Add Email"}
                  formatCreateLabel={formatCreate}
                  value={toEmails.map((el) => ({
                    value: el,
                    label: el,
                  }))}
                  options={emailOptions}
                  onChange={(value) => {
                    setToEmails(
                      value.map((el) => el.value)
                      // value.filter((v, i, a) => a.indexOf(v) === i)
                    );
                  }}
                  onCreateOption={(option) => {
                    const res = Validators.email(option);

                    if (option.length === 0 || (res && res.error)) {
                      setEmailError("Please add valid Email");
                      return;
                    }
                    setEmailError(null);
                    setToEmails((prev) => [...prev, option]);
                  }}
                />
                {emailError && <p className="text-red-600">{emailError}</p>}
              </div>
              <InputField
                key={2}
                value={subject}
                label={"Subject"}
                isRequired={true}
                placeholder={"Enter Subject"}
                type={"text"}
                validators={[
                  {
                    check: Validators.required,
                    message: "This field is required",
                  },
                ]}
                extraProps={{
                  value: subject,
                }}
                inputRef={subjectRef}
                onChange={setSubject}
                classNameDiv="flex-grow"
                classNameError="block"
                classNameInput="px-2 rounded border border-[hsl(0, 0%, 80%)] w-full h-10 focus:outline-none px-2"
                classNameLabel="font-semibold block pb-1"
              />
            </div>
            <div className="items-start mt-5 w-1/2 min-w-[250px]">
              <div className="font-semibold mb-1">
                Description<span className="text-red-500"> *</span>
              </div>
              <div>
                <div className="flex flex-row mt-2 w-full">
                  <div className="w-full relative">
                    <Editor
                      wrapperClassName="w-full  border-solid border-2 w-full min-h-[150px] rounded-md "
                      editorClassName="w-full px-2 max-h-[150px]"
                      toolbarClassName="mb-1"
                      placeholder={"Enter Description"}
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
                      onEditorStateChange={handleChangeDescription}
                      editorState={editorState}
                      value={""}
                    />
                  </div>
                  {error && <p className="text-red-600">{error}</p>}
                </div>
                <div className="flex flex-col mt-5">
                  <div className="text-[#2164E8]  mb-3 break-words">
                    Use <span className="font-semibold mx-1">Ctrl + Click</span>{" "}
                    to upload multiple files at a time using the explorer pop-up
                  </div>
                  <div className="flex flex-row gap-4 items-center">
                    <div className="flex flex-col mb-2">
                      <div className="font-bold">Upload Files :</div>
                      <div className="text-gray-500 ml-1 ">(Optional)</div>
                    </div>
                    <div className="flex flex-row flex-wrap ml-10 mt-2 ">
                      <input
                        type="file"
                        name="file"
                        onChange={(e) => {
                          setSelectedFiles([...e.target.files]);
                        }}
                        id="file-upload"
                        hidden
                        multiple
                        accept=".pdf,.csv"
                      />
                      <label
                        htmlFor="file-upload"
                        className="bg-white min-h-[32px] border rounded-sm py-[6px] px-[20px] cursor-pointer"
                      >
                        {" "}
                        Choose files{" "}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {files && (
              <div>
                <p className="text-gray-500 mt-4">Uploaded Files</p>
                <div className="mt-2 flex gap-4 flex-wrap">
                  {files.map((file) => (
                    <div
                      key={file.name}
                      className="border border-gray-300 rounded-sm px-8 py-4 "
                    >
                      {file.name}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex items-center justify-between w-full h-full mb-10">
              <button
                type="Submit"
                className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
              >
                Post
              </button>
              <CvVerifyModal
                openModal={openModal}
                setOpenModal={setOpenModal}
                title={"New Announcements"}
                question={"Are you sure you want to send this announcements"}
                yesButtontext={"Yes"}
                noButtontext={"No"}
                handleclick={handleSubmit}
              />
            </div>
          </form>
        </div>

        <div>
          <Announcements />
        </div>
      </div>
    </>
  );
};
export default CompanyAnnouncements;
