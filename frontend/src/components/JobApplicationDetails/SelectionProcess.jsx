import React from "react";
import NA from "../global/NA";

const YesNo = ({ value }) => {
  return <p className="text-gray-900">{value ? "Yes" : "No"}</p>;
};

const getTestDuration = (duration) => {
  if (duration.length === 1) {
    return `${duration} hours`;
  }
  if (duration.length <= 3) {
    return `${duration} (mins)`;
  }
  return duration;
};
function SelectionProcess({ job }) {
  const data = [
    {
      name: "PPT",
      value: <YesNo value={job?.selection_process?.ppt} />,
      width: "w-full",
    },
    // {
    //   name: "Webinar",
    //   value: <YesNo value={job?.selection_process?.webinar} />,
    //   width: "w-full",
    // },
    {
      name: "Resume Shortlist",
      value: <YesNo value={job?.selection_process?.resume_shortlist} />,
      width: "w-full",
    },
    {
      name: "Written Test",
      nameClassName: "text-lg text-gray-900 font-bold",
    },
    {
      name: "Interview",
      nameClassName: "text-lg text-gray-900 font-bold",
    },

    {
      name: "Technical Test",
      value: <YesNo value={job?.selection_process?.technical_test} />,
    },

    {
      name: "On Campus Interview",
      value: <YesNo value={job?.selection_process?.in_person_interview} />,
    },

    {
      name: "Aptitude Test",
      value: <YesNo value={job?.selection_process?.aptitude_test} />,
    },

    {
      name: "Telephonic Interview",
      value: <YesNo value={job?.selection_process?.telephonic_interview} />,
    },

    {
      name: "Online Test",
      value: <YesNo value={job?.selection_process?.online_test} />,
    },

    // {
    //   name: "Skype",
    //   value: <YesNo value={job?.selection_process?.skype_interview} />,
    // },

    {
      name: "Offline Test",
      value: <YesNo value={job?.selection_process?.offline_test} />,
    },

    {
      name: "Video Conferencing",
      value: (
        <YesNo value={job?.selection_process?.video_conferencing_interview} />
      ),
    },

    {
      name: "Test Duration",
      value: job?.selection_process?.test_duration ? (
        getTestDuration(job.selection_process.test_duration)
      ) : (
        <NA />
      ),
    },

    {
      name: "Medical Test",
      value: <YesNo value={job?.selection_process?.medical_test} />,
    },

    {
      name: "Test Requirements",
      value: job?.selection_process?.test_requirements || <NA />,
      width: "w-full",
    },

    {
      name: "Group Discussions",
      value: <YesNo value={job?.selection_process?.group_discussion} />,
    },
  ];
  return (
    <div className="flex flex-wrap p-3 mt-2">
      {data.map((item, index) => (
        <div
          className={
            "py-4 min-w-[200px] " + (item.width ? item.width : " w-2/5")
          }
        >
          <div
            className={
              "text-sm font-normal leading-5 text-[#353B47] " +
              item.nameClassName
            }
          >
            {item.name}
          </div>
          <div
            className={
              "text-sm font-normal leading-5 text-[#1E2532] " +
              item.valueClassname
            }
          >
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SelectionProcess;
