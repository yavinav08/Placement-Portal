import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { DelProgramme, getAllProgrammes } from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import styles from "./ProgrammesList.module.css";
import Button from "./Button";
import AddProgrammeModal from "./AddProgrammeModal";
import DeleteProgrammeModal from "./DeleteProgrammeModal";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";

const ProgrammesList = (props) => {
  const [openModal, setOpenModal] = useState(false);
  const authData = useSelector((state) => state.authData.authData);
  const [selectedRow, setSelectedRow] = useState(null);
  const [openDelModal, setOpenDeleteModal] = useState(false);
  const [programData, setProgramData] = useState([]);

  const handleDelete = async (programmeId) => {
    try {
      await DelProgramme(programmeId);
      showToast({
        type: "success",
        msg: "Programme Deleted!!",
      });
      setProgramData((prev) => prev.filter((el) => el._id !== programmeId));
      setOpenDeleteModal(false);
    } catch (err) {
      setOpenDeleteModal(false);
      showError(err);
    }
  };

  useEffect(() => {
    getAllProgrammes()
      .then((res) => {
        const data = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
          };
        });
        setProgramData(data);
      })
      .catch((err) => {
        showError(err);
      });
  }, []);
  const columns = [
    {
      Header: "ID",
      accessor: "index",
      disableFilters: true,
    },
    {
      Header: "Programme",
      accessor: "programme",
    },
    {
      Header: "Department",
      accessor: "department",
    },
    {
      Header: "Discipline",
      accessor: "discipline",
    },
    {
      Header: "Major",
      accessor: "major",
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
    {
      Header: "Minor",
      accessor: "minor",
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
    {
      Header: "Delete Programme",
      accessor: "_id",
      Cell: ({ row }) => (
        <p
          className="text-red-400 my-2 cursor-pointer hover:text-red-600"
          onClick={() => {
            setSelectedRow(row.original);
            setOpenDeleteModal(true);
          }}
        >
          Delete
        </p>
      ),
    },
  ];
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div className="p-6 py-8">
      <Helmet>
        <title>Programme List | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div className={`${styles.heading} py-2 px-4`}>All Programmes</div>
      <div>
        <CustomTable
          column_header={columns}
          table_data={programData}
          sortableColumns={true}
          childComponent={
            <Button
              text="＋ &nbsp; Add Programme"
              setOpenModal={setOpenModal}
              openModal={openModal}
            />
          }
        />
      </div>
      <AddProgrammeModal
        setOpenModal={setOpenModal}
        // profile={profile}
        openModal={openModal}
        title={"Add Programme"}
        setProgramData={setProgramData}
      />
      <DeleteProgrammeModal
        handleDelete={handleDelete}
        openModal={openDelModal}
        setOpenModal={setOpenDeleteModal}
        programme={selectedRow}
        setProgramData={setProgramData}
      />
    </div>
  );
};

export default ProgrammesList;
