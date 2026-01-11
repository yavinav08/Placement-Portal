import React, { useEffect, useState } from "react";
import BulkDownload from "../../../../components/global/BulkDownload.js";
import { useDispatch,useSelector } from "react-redux";
import {
  downloadData,
  setDownloadData,
} from "../../../../redux/slices/bulkDataDownload";
import {
  companyData,
  studentData,
} from "../../../../redux/slices/bulkDataDownload";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useMediaQuery } from "react-responsive";

const StudentDetailsDownload = () => {
  const params = useParams();
  const authData = useSelector((state) => state.authData.authData);
  let basicInfo = [
    { id: "cv", name: "CV", isChecked: true },
    { id: "cv.portfolio_Link", name: "Portfolio", isChecked: true },
    { id: "name", name: "Full Name", isChecked: true },
    { id: "roll_number", name: "Roll Number", isChecked: true },
    { id: "email", name: "IITG Web Mail", isChecked: true },
    { id: "dob", name: "DOB", isChecked: true },
    { id: "gender", name: "Gender", isChecked: true },
    // { id: "category", name: "Category", isChecked: true },
    { id: "hostel", name: "Hostel", isChecked: true },
    { id: "room_number", name: "Room Number", isChecked: true },
    { id: "nationality", name: "Nationality", isChecked: true },
    { id: "disability", name: "Physical Disablity Status", isChecked: true },
  ];
  if (authData.role==="coordinator"){
    basicInfo.push({ id: "category", name: "Category", isChecked: true });
  }
  let gradesInfo = [
    { id: "major_cpi", name: "Major CPI", isChecked: true },
    // { id: "minor_cpi", name: "Minor CPI", isChecked: true },
    { id: "backlogs", name: "Number of Active Backlogs", isChecked: true },
    {
      id: "semester_wise_spi.spi_1",
      name: "SPI 1st Semester",
      isChecked: true,
    },
    {
      id: "semester_wise_spi.spi_2",
      name: "SPI 2nd Semester",
      isChecked: true,
    },
    {
      id: "semester_wise_spi.spi_3",
      name: "SPI 3rd Semester",
      isChecked: true,
    },
    {
      id: "semester_wise_spi.spi_4",
      name: "SPI 4th Semester",
      isChecked: true,
    },
    {
      id: "semester_wise_spi.spi_5",
      name: "SPI 5th Semester",
      isChecked: true,
    },
    {
      id: "semester_wise_spi.spi_6",
      name: "SPI 6th Semester",
      isChecked: true,
    },
    {
      id: "semester_wise_spi.spi_7",
      name: "SPI 7th Semester",
      isChecked: true,
    },
  ];
  let contactInfo = [
    { id: "alt_email", name: "Alternative Email", isChecked: true },
    { id: "mobile_campus", name: "Mobile (Guwahati)", isChecked: true },
    {
      id: "mobile_campus_alt",
      name: "Alternate Mobile (Guwahati)",
      isChecked: true,
    },
    { id: "mobile_home", name: "Mobile (Home)", isChecked: true },
  ];
  let programmeInfo = [
    { id: "year_of_admission", name: "Year", isChecked: true },
    { id: "year_of_minor_admission", name: "Minor Year", isChecked: true },
    { id: "major.department", name: "Department", isChecked: true },
    { id: "minor.department", name: "Minor Department", isChecked: true },
    { id: "major.programme", name: "Programme", isChecked: true },
    { id: "minor.programme", name: "Minor Programme", isChecked: true },
    { id: "major.discipline", name: "Discipline", isChecked: true },
    { id: "minor.discipline", name: "Minor Discipline", isChecked: true },
  ];
  let schoolingInfo = [
    {
      id: "schooling.x_board",
      name: "10th Examination Board",
      isChecked: true,
    },
    {
      id: "schooling.xii_exam_board",
      name: "12th Examination Board",
      isChecked: true,
    },
    {
      id: "schooling.x_exam_medium",
      name: "10th Examination Medium",
      isChecked: true,
    },
    {
      id: "schooling.xii_exam_medium",
      name: "12th Examination Medium",
      isChecked: true,
    },
    {
      id: "schooling.x_pass_year",
      name: "10th Examination Passing Year",
      isChecked: true,
    },
    {
      id: "schooling.xii_pass_year",
      name: "10th Examination Passing Year",
      isChecked: true,
    },
    {
      id: "schooling.x_percentage",
      name: "Class 10 Percentage(out of 100) OR CGPA(out of 10)",
      isChecked: true,
    },
    {
      id: "schooling.xii_percentage",
      name: "Class 12 Percentage(out of 100) OR CGPA(out of 10)",
      isChecked: true,
    },
    {
      id: "entrance_examination",
      name: "Name of Entrance Exam",
      isChecked: true,
    },
    {
      id: "jee_ma_gate_rank",
      name: "JEE/GATE/JAM/Other Entrace Exam All India Ranks ",
      isChecked: true,
    },
    { id: "rank_category", name: "Rank Category", isChecked: true },
    { id: "schooling.gap", name: "Gap in Study", isChecked: true },
  ];

  const dispatch = useDispatch();
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });

  useEffect(() => {
    let keys = [];
    keys = keys.concat(basicInfo.map((el) => el.id));
    keys = keys.concat(schoolingInfo.map((el) => el.id));

    keys = keys.concat(gradesInfo.map((el) => el.id));
    keys = keys.concat(contactInfo.map((el) => el.id));
    keys = keys.concat(programmeInfo.map((el) => el.id));
    dispatch(setDownloadData({ typeOfData: "studentDetails", keys }));
  }, []);

  return (
    <>
      <Helmet>
        <title>Student Details Download | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div className="flex flex-col p-6">
        {/* <div className="flex flex-row items-stretch ">
          <Link to="../students" className="self-center font-medium text-m text-blue-600">
            Students
          </Link>
        </div> */}
        <div className="flex flex-col h-screen ">
          <div className="grid grid-flow-col gap-4 items-stretch h-24 mt-8 bg-white">
            <div className="flex flex-col place-items-start ">
              <div className="font-bold  mt-6 ml-2 text-3xl">Student Data</div>
            </div>
            <div className="self-center">
              <div className="self-center"></div>
            </div>
            <div className="flex flex-row self-center item-stretch">
              <div className="self-center"></div>
            </div>

            <div className="flex flex-row  h-8 mt-2 mr-4 bg-white">
              <div className=" pl-[390px] mt-5">
                <button
                  className="bg-blue-600 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center"
                  onClick={() => {
                    dispatch(studentData("studentDetails", params.id));
                  }}
                >
                  <svg
                    className="fill-white w-4 h-4 mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
                  </svg>
                  <span className="text-white">Download</span>
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4  h-48 mt-2 bg-gray">
            <div className="flex-col border-b-2 border-blue-600 h-[325px] mt-2 bg-white">
              <BulkDownload
                userData={basicInfo}
                heading="Basic Information"
                typeOfData="studentDetails"
              />
            </div>
            <div className="flex-col border-b-2 border-blue-600 h-[325px] mt-2 bg-white">
              <BulkDownload
                userData={gradesInfo}
                heading="Grades"
                typeOfData="studentDetails"
              />
            </div>
            <div className="row-span-2 flex-col border-b-2 border-blue-600 minh-[236px] mt-2 bg-white">
              <BulkDownload
                userData={schoolingInfo}
                heading="Schooling Academics"
                typeOfData="studentDetails"
              />
            </div>
            <div className="flex-col border-b-2 border-blue-600 h-[300px] mt-2 bg-white">
              <BulkDownload
                userData={contactInfo}
                heading="Contact Information"
                typeOfData="studentDetails"
              />
            </div>
            <div className="flex-col border-b-2 border-blue-600 h-[300px] mt-2 bg-white">
              <BulkDownload
                userData={programmeInfo}
                heading="Programmes"
                typeOfData="studentDetails"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentDetailsDownload;
