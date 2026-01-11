import React, { useState } from "react";
import { applyJob, withdrawJob } from "../../../../../api/studentApi";
import { useDispatch } from "react-redux";
import { addJob, removeJob } from "../../../../../redux/slices/authSlice";
import showToast, { showError } from "../../../../../utils/showToast";
import Modal from "../../../../../components/global/Modal/Modal";
import { ApplyModal } from "./ApplyModal";
import { WithdrawModal } from "./WithdrawModal";

export const Action = ({ jobData, setJobData, value }) => {
  // // console.log(jobData[value.index].application_deadline);

  const applicationDeadline = new Date(value.row.application_deadline);
  // console.log(applicationDeadline.getTime(), Date.now());
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [openApplyModal, setOpenApplyModal] = useState(false);
  const [openWithdrawModal, setOpenWithdrawModal] = useState(false);

  const handleApply = (job_id, profile) => {
    setLoading(true);
    applyJob(job_id, profile)
      .then((res) => {
        const newData = jobData.map((job, index) => {
          if (job._id === job_id) {
            job.status = true;
            job.action.applied = true;
            job.action.cv_applied = profile;
          }
          return job;
        });
        dispatch(addJob({ job: job_id, profile }));
        setJobData(newData);
        setOpenApplyModal(false);
        setLoading(false);
        showToast({ msg: "Application Submitted" });
      })
      .catch((e) => {
        setOpenApplyModal(false);
        setLoading(false);
        showError(e);
      });
  };
  const handleWithdraw = (job_id) => {
    setLoading(true);
    withdrawJob(job_id)
      .then((res) => {
        const newData = jobData.map((job, index) => {
          if (job._id === job_id) {
            job.status = false;
            job.action.applied = false;
          }
          return job;
        });
        dispatch(removeJob(job_id));
        setJobData(newData);
        setOpenWithdrawModal(false);
        setLoading(false);
        showToast({ msg: "Application Withdrawn" });
      })
      .catch((e) => {
        setOpenWithdrawModal(false);
        setLoading(false);
        showError(e);
      });
  };

  return (
    <>
    
      <Modal
        setOpenModal={setOpenApplyModal}
        openModal={openApplyModal}
        children={
          <ApplyModal
            jobData={jobData}
            value={value}
            loading={loading}
            setOpenModal={setOpenApplyModal}
            handleApply={handleApply}
          />
        }
        title={"Apply for Job"}
      />
      <Modal
        setOpenModal={setOpenWithdrawModal}
        openModal={openWithdrawModal}
        children={
          <WithdrawModal
            jobData={jobData}
            value={value}
            loading={loading}
            setOpenModal={setOpenWithdrawModal}
            handleWithdraw={handleWithdraw}
          />
        }
        title={"Withdraw application"}
      />
      {loading ? (
        <button className="border border-black p-2 w-24 hover:bg-black hover:text-white">
          Loading...
        </button>
      ) : !value.applied ? (
        <>
        {
          
        (applicationDeadline.getTime()<Date.now())?(
        <div className="group static relative">
          <div
          className="invisible absolute top-[-10px] left-[-35px] w-[10.8rem] px-[0.3rem] py-[0.25rem]  text-[0.8rem] break-words text-gray-900 bg-white rounded-sm border border-gray-200 shadow-sm  group-hover:visible"
          >Job Application deadline over
          </div>
          <button
            // dataTooltipTarget="tooltip-light" 
            // dataTooltipStyle="light"
            className="border rounded-sm bg-gray-300 text-gray-400 font-bold p-2 w-24 "
            disabled
          >            
          {" "}
            Apply{" "}
          </button>
          {/* <div id="tooltip-light" role="tooltip" className="inline-block absolute invisible z-10 py-2 px-3 text-sm font-medium text-gray-900 bg-white rounded-lg border border-gray-200 shadow-sm opacity-0 tooltip">
              hii
              <div className="tooltip-arrow" data-popper-arrow> </div>
          </div> */}
          
        </div>)
        :
        (<button
          className="border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 w-24"
          onClick={() => setOpenApplyModal(true)}
        >
          {" "}
          Apply{" "}
        
        </button>)
      }
        </>
      ) : (
        <>
        {
        (applicationDeadline.getTime()<Date.now())?(
          <div className="group static relative">
          <div
          className="invisible absolute top-[-10px] left-[-35px] w-[10.8rem] px-[0.3rem] py-[0.25rem]  text-[0.8rem] break-words text-gray-900 bg-white rounded-sm border border-gray-200 shadow-sm  group-hover:visible"
          >Job Application deadline over
          </div>
          <button
          className="border rounded-sm bg-gray-300 text-gray-400 font-bold p-2 w-24 tooltip"
          onClick={() => setOpenWithdrawModal(true)}
          disabled
        >
          {" "}
          Withdraw{" "}
        </button>
        </div>
        )
        :
        (
        <button
          className="border border-black p-2 rounded-sm w-24 hover:bg-black hover:text-white"
          onClick={() => setOpenWithdrawModal(true)}
        >
          {" "}
          Withdraw{" "}
        </button>)
      }
        </>
      )}
    </>
  );
};
