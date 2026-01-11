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
import "../../../../Auth/Register/ProgressBar.css";
import { useDispatch, useSelector } from "react-redux";
import {
  getJAFAction,
  updateJAFAction,
} from "../../../../../redux/slices/jafData/jafActions";
import styles from "./EligibilityCriteria.module.css";
import { getAllProgrammes } from "../../../../../api";
import Degree from "./Degree";
import { setSchoolEligiblity } from "../../../../../redux/slices/jafData/jafSlice";
import showToast from "../../../../../utils/showToast";
import LabelSwitch from "./LabelSwitch";

const EligibilityCriteria = () => {
  const navigate = useNavigate();
  const jafData = useSelector((state) => state.jaf.jafData);
  const dispatch = useDispatch();
  const [branches, setBranches] = useState({});
  const [eligibility, setEligibility] = useState({});
  // console.log("Heloo",jafData)
  // const [] =
  const handleSubmit = (e) => {
    e.preventDefault();
    let eligible_progs = [];
    Object.keys(eligibility).map((programme_id) => {
      eligible_progs = [
        ...eligible_progs,
        { programme: programme_id, ...eligibility[programme_id] },
      ];
    });

    let allowed_count = 0;
    eligible_progs.map((prog) => {
      if (prog.major.allowed || prog.minor.allowed) {
        allowed_count++;
      }
    });

    if (allowed_count == 0) {
      showToast({ msg: "Please select atleast one programme.", type: "error" });
      return;
    }

    dispatch(
      updateJAFAction({
        eligible_programmes: eligible_progs,
        eligibility: jafData?.eligibility,
        is_eligibility_done: true,
      })
    );
    navigate("../salary");
  };

  useEffect(() => {
    getAllProgrammes().then((res) => {
      let progs = {};
      res.data?.data?.map((obj) => {
        progs[obj.programme] = [];
      });
      res.data?.data?.map((obj) => {
        progs[obj.programme] = [...progs[obj.programme], obj];
      });
      setBranches(progs);
    });
    if (jafData?.eligible_programmes) {
      let elg = {};
      jafData?.eligible_programmes.map((prog) => {
        elg[prog.programme] = { ...prog };
      });
      setEligibility(elg);
    }
  }, [jafData?.eligible_programmes]);

  useEffect(() => {
    dispatch(
      setSchoolEligiblity({
        percentage_in_X: 0.0,
        percentage_in_XII: 0.0,
      })
    );
  } ,[]);

  return (
    <>
      <div className="flex flex-col">
        <div className="w-full mt-4 max-w-[1129px] grid  text-sm bg-white ">
          <form onSubmit={handleSubmit} className="w-full h-full grid px-8">
            <div className="w-full flex flex-row py-4">
              <div className="font-bold text-sm mt-2">
                Details for job designation of: {jafData?.job_designation}
              </div>
            </div>
            <div className="mt-4">
              <LabelSwitch 
              text="Allow Backlogs" 
              name="allow_backlog"
              />
            </div>
            <div className={`${styles.text} py-6`}>
              Select Eligibile Programs or expand to select disciplines
              individually
            </div>
            {Object.keys(branches).map((branch, ind) => {
              return (
                <Degree
                  name={branch}
                  branches={branches[branch]}
                  key={ind}
                  eligibility={eligibility}
                  setEligibility={setEligibility}
                />
              );
            })}
            <div className="flex items-center justify-between  w-full h-full mb-10">
              <button
                type="Submit"
                className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
              >
                Save And Next
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
export default EligibilityCriteria;
