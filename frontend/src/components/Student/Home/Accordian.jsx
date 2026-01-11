import React, { useState } from "react";
import AccordionUI from "./AccordianUI";
const Accordion = () => {
  const [Index, setIndex] = useState(false);

  const data = [
    {
      id: 1,
      question: "Registration",
      answer: <>
                <div>
                    Complete all the steps below to register yourself in the Placement process.
                </div>
            </>,
    },
    {
      id: 2,
      question: "Preference List",
      answer:<>
                <div>
                    Fill out your preference order of companies/job profiles. Your Preference List will be used to schedule your interviews accordingly.
                </div>
            </>,
    },
    {
      id: 3,
      question: "Apply for job",
      answer: <>
                <div>
                    Apply for jobs in which you are interested from the list of companies/job profiles. You can apply using the CVs you have already uploaded.
                </div>
            </>
        ,
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center w-full">
      {data.map((data) => {
        return (
          <AccordionUI
            key={data.id}
            title={data.question}
            Id={data.id}
            children={data.answer}
            Index={Index}
            setIndex={setIndex}
          ></AccordionUI>
        );
      })}
    </div>
  );
};
export default Accordion;