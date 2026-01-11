import React from "react";
import NA from "../global/NA";
import showToast from "../../utils/showToast";
import { useSelector } from "react-redux";
import { BACKEND_API } from "../../api";
import { useParams } from "react-router-dom";
export const downloadStudentCV = (url, filename) => {
  fetch(url, {
    method: "GET",
  })
    .then((response) => response.blob())
    .then((blob) => {
      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);

      // Append to html link element page
      document.body.appendChild(link);

      // Start download
      link.click();

      // Clean up and remove the link
      link.parentNode.removeChild(link);
      showToast({
        msg: "Downloading" ,
        type: "loading",
      });
    });
};
function CV({ student }) {
  const authData = useSelector((state) => state.authData.authData);
  const params = useParams();
  let data = [
    {
      name: "Resume Info",
      nameClassName: "text-lg text-gray-900 font-bold",
      noValue: true,
      width: "w-full",
    },
  ];
  // console.log("stud",student);
  if (authData.role === "company") {
    data = [
      ...data,
      {
        name: "Applied CV",
        value: (
          <a
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              downloadStudentCV(
                student?.cv[student?.cvProfile],
                `${
                  student.roll_number +
                  "_" +
                  student.name
                }.pdf`
              );
            }}
          >
            Download
          </a>
        ),
      },
    ];
  } else {
    data = [
      ...data,
      {
        name: "CV1",
        value: (
          <div>
            {student?.cv?.tech && 
          <a
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              downloadStudentCV(
                student?.cv.tech,
                `${
                  student.roll_number +
                  "_" +
                  student.name+'_tech'
                }.pdf`
              );
            }}
            >
            Download
          </a>}
          {!student?.cv?.tech && 
          <div>
          No CV
        </div>          
          }
          </div>
        ),
      },
      {
        name: "CV2",
        value: (
          <div>
            {student?.cv?.non_tech && 
          <a
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            downloadStudentCV(
              student?.cv.non_tech,
              `${
                student.roll_number +
                "_" +
                student.name+'_non_tech'
              }.pdf`
            );
          }}
          >
          Download
        </a>}
          {!student?.cv?.non_tech && 
          <div> No CV </div>}
          </div>
        ),
      },
      {
        name: "CV3",
        value: (
          <div>
            {student?.cv?.core && 
          <a
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            downloadStudentCV(
              student?.cv.core,
              `${
                student.roll_number +
                "_" +
                student.name+'_core'
              }.pdf`
            );
          }}
          >
          Download
        </a>}
          {!student?.cv?.core && 
          <div>
            No CV
            </div>}
          </div>
        ),
      },
      {
        name: "Portfolio Link",
        value: (
          <div>
            {student?.cv?.portfolio_Link && 
          <a
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 cursor-pointer"
          href={student.cv.portfolio_Link}
          >
          View
        </a>}
          {!student?.cv?.portfolio_Link && 
          <div>
            No Portfolio
            </div>}
          </div>
        ),
      },
    ];
  }
  return (
    <div className="flex flex-wrap p-3 mt-2">
      {data.map((item, index) => (
        <div
          className={
            "py-4 min-w-[200px] overflow-auto " + (item.width ? item.width : " w-2/5")
          }
        >
          <div
            className={
              "text-sm  leading-5 text-[#353B47] " + item.nameClassName
            }
          >
            {item.name}
          </div>
          {!item.noValue && (
            <div
              className={
                "text-sm leading-5 text-[#1E2532] " + item.valueClassname
              }
            >
              {item.value || <NA />}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default CV;
