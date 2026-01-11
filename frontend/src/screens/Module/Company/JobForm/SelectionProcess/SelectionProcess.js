import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getJAFAction,
  updateJAFAction,
} from "../../../../../redux/slices/jafData/jafActions";
import HeaderLine from "./HeaderLine";
import LabelInput from "./LabelInput";
import LabelSwitch from "./LabelSwitch";
import styles from "./SelectionProcess.module.css";
const SelectionProcess = () => {
  const dispatch = useDispatch();
  const jafData = useSelector((state) => state.jaf.jafData);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      updateJAFAction({
        selection_process: jafData.selection_process,
        is_selection_process_done: true,
      })
    );
    navigate("../bond");
  };

  return (
    <div className={`flex flex-col ${styles.cont} mt-4 w-full max-w-[1129px]`}>
      <HeaderLine text="Prior to shortlisting" />
      <LabelSwitch text="PPT" name="ppt" />
      {/* <LabelSwitch text="Webinar" name="webinar" /> */}
      <LabelSwitch text="Shortlist from resume" name="resume_shortlist" />
      <HeaderLine text="Tests" />
      <LabelSwitch text="Technical Test" name="technical_test" />
      <LabelSwitch text="Aptitude Test" name="aptitude_test" />
      <LabelSwitch text="Online Test" name="online_test" />
      <LabelSwitch text="Offline Test" name="offline_test" />
      <LabelSwitch text="Group Discussion" name="group_discussion" />
      <LabelInput
        label="Test Duration (in mins)"
        placeholder=""
        name="test_duration"
      />
      <LabelInput
        label="Test Requirements"
        placeholder="State any requirement the applicant needs to mind before attempting test"
        name="test_requirements"
      />
      <HeaderLine text="Interview" />
      <LabelSwitch text="On Campus Interview" name="in_person_interview" />
      <LabelSwitch text="Telephonic Interview" name="telephonic_interview" />
      {/* <LabelSwitch text="Skype Interview" name="skype_interview" /> */}
      <LabelSwitch
        text="Video Conferencing"
        name="video_conferencing_interview"
      />
      <LabelSwitch text="Medical Test" name="medical_test" />
      <div className="flex items-center justify-between  w-full h-full my-6">
        <button
          type="Submit"
          className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
          onClick={handleSubmit}
        >
          Save and Next
        </button>
      </div>
    </div>
  );
};

export default SelectionProcess;
