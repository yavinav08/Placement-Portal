import React, { useEffect } from "react";
import { Routes, Route, useParams } from "react-router-dom";
import { useState } from "react";
import "../global/Modal/Modal.css";
import BasicInfo from "./BasicInfo";
import Address from "./Address";
import Schooling from "./Schooling";
import Academics from "./Academics";
import EntranceExam from "./EntranceExam";
import Cpi from "./Cpi";
import CV from "./CV";
import showToast, { showError } from "../../utils/showToast";
import { getRegisteredStudent, getStudent, verifyCvApi } from "../../api";
import NavBar from "../JobApplicationDetails/NavBar";
import Button from "../../screens/Module/Coordinator/JobsList/Button";
import { useSelector } from "react-redux";
import { Helmet } from "react-helmet";
import CvVerifyModal from "../../screens/Module/Coordinator/Students/CvVerifyModal";

const VerifyCV = ({ studentId, setStudent, student }) => {
  const [openModal, setOpenModal] = useState(false);
  const authData= useSelector(state=>state.authData.authData)
  const handleApprove = async () => {
    try {
      const res = await verifyCvApi(studentId, {
        cv_verified: true,
      });
      showToast({
        type: "success",
        msg: "Cv verified!",
      });
      setStudent(res.data.data);
    } catch (err) {
      showError(err);
    }
  };

  const handleFeePaid = async () => {
    try {
      const res = await verifyCvApi(studentId, {
        fee_paid: true,
      });
      showToast({
        type: "success",
        msg: "Fee payment complete!",
      });
      setStudent(res.data.data);
    } catch (err) {
      showError(err);
    }
  };
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {authData.role !== "company" ? (
            <RegistrationStatus registration_complete={student?.registration_complete || false}/>
          ) : null}
      {!student?.cv_verified && (
        <Button text="Verify CV" onClick={handleApprove} />
      )}
      {student?.cv_verified && (
        <div className="flex items-center">
          <svg
            width="10"
            height="8"
            viewBox="0 0 10 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
              fill="#107C10"
            />
          </svg>{" "}
          &nbsp; Verified
        </div>
      )}
      {!student?.fee_paid && (
        <Button
          text="Mark Fees Paid"
          onClick={() => setOpenModal(!openModal)}
        />
      )}

      {student?.fee_paid && (
        <div className="flex items-center">
          <svg
            width="10"
            height="8"
            viewBox="0 0 10 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
              fill="#107C10"
            />
          </svg>{" "}
          &nbsp; Fees paid
        </div>
      )}
      <CvVerifyModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        title={"Mark Fees Paid"}
        handleclick={handleFeePaid}
        question={"Are you sure you want to approve the fee payment status ?"}
        yesButtontext={"Yes"}
        noButtontext={"No"}
      />
    </div>
  );
};

const Verified = () => {
  return (
    <div className="flex items-center">
      <svg
        width="10"
        height="8"
        viewBox="0 0 10 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
          fill="#107C10"
        />
      </svg>{" "}
      &nbsp; Verified
    </div>
  );
};


const RegistrationStatus = ({registration_complete}) => {
  return (
    registration_complete ? <div className="flex items-center">
      <svg
        width="10"
        height="8"
        viewBox="0 0 10 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.9496 5.88894L2.03033 3.96967C1.73744 3.67678 1.26256 3.67678 0.96967 3.96967C0.676777 4.26257 0.676777 4.73744 0.96967 5.03033L3.46967 7.53033C3.78152 7.84218 4.29383 7.81894 4.57617 7.48014L9.57617 1.48014C9.84134 1.16193 9.79835 0.689011 9.48014 0.423838C9.16193 0.158665 8.68901 0.201658 8.42383 0.519865L3.9496 5.88894Z"
          fill="#107C10"
        />
      </svg>{" "}
      &nbsp; Profile Complete
    </div>:<p>Profile Incomplete</p>
  );
};

const StudentDetailRoute = () => {
  const params = useParams();
  const [student, setStudent] = useState(null);
  const authData = useSelector((state) => state.authData.authData);

  // console.log(params)
  const getData = async () => {
    try {
      let res;
      if (authData.role === "company"|| params.cvId) {
        res = await getRegisteredStudent(params.jobId, params.cvId);
      } else {
        res = await getStudent(params.studId);
      }
      setStudent(res.data.data);
      showToast({
        type: "success",
        msg: "Student Info fetched",
      });
    } catch (err) {
      //   // console.log(err);
      //   showToast({
      //       type:"error",
      //       msg:"Something went wrong"
      //   })
      showError(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const navList = [
    {
      header: "Basic Info",
      to: "details",
      element: <BasicInfo student={student} />,
    },
    {
      header: "Address Info",
      to: "address",
      element: <Address student={student} />,
    },
    {
      header: "Schooling Info",
      to: "schooling",
      element: <Schooling student={student} />,
    },
    {
      header: "Academics",
      to: "academics",
      element: <Academics student={student} />,
    },
    {
      header: "Entrance Exam",
      to: "entrance",
      element: <EntranceExam student={student} />,
    },
    {
      header: "CPI Info",
      to: "cpi",
      element: <Cpi student={student} />,
    },
    {
      header: "CV info",
      to: "cv",
      element: <CV student={student} />,
    },
  ];
  return (
    <div className="p-6">
      <Helmet>
        <title>Student Profile | Placement Portal</title>
      </Helmet>
      <div
        className="p-2 px-4 bg-white"
        style={{
          boxShadow:
            "0px 0.3px 0.9px rgba(27, 33, 45, 0.1), 0px 1.6px 3.6px rgba(27, 33, 45, 0.13)",
        }}
      >
        <div className="flex items-center justify-between w-full px-2">
          <h1 className="text-[32px] my-2 font-[600]">
            {student?.name || "Student Details"}
          </h1>
          {authData.role !== "company" ? (
            <VerifyCV
              studentId={student?._id}
              setStudent={setStudent}
              student={student}
            ></VerifyCV>
          ) : null}

        </div>
        <NavBar navList={navList} />
        <Routes>
          {navList.map((item, idx) => (
            <Route
              key={idx}
              exact
              path={`/${item.to}`}
              element={item.element}
            />
          ))}
        </Routes>
      </div>
    </div>
  );
};
export default StudentDetailRoute;
