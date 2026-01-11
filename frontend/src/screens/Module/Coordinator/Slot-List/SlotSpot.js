import CustomTable from "../../../../components/global/CustomTable/CustomTable";
import { getAllSlots,getCurrentSlot,DelSlot } from "../../../../api";
import showToast, { showError } from "../../../../utils/showToast";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import styles from "../Slot-List/SlotList.module.css";
import Button from "../ProgrammesList/Button";
import AddSlotModal from "../Slot-List/AddSlotModal";
import DeleteSlotModal from "../Slot-List/DeleteSlotModal";
import { useMediaQuery } from "react-responsive";
import { Helmet } from "react-helmet";

const SlotSpot = (props) => {
  const [openModal, setOpenModal] = useState(false);
  const authData = useSelector((state) => state.authData.authData);
  const [selectedRow, setSelectedRow] = useState(null);
  const [openDelModal, setOpenDeleteModal] = useState(false);
  const [slotData, setSlotData] = useState([]);
  const [currentPriorityNumber,setCurrentPriorityNumber]=useState(0);

  const handleDelete = async (slot) => {
    try {
      if(slot.priority <= currentPriorityNumber) {
           showToast({ msg: "Could not delete previous/current slot", type: "error" });
           return;
      }
      await DelSlot(slot._id);
      showToast({
        type: "success",
        msg: "slot/spot Deleted!!",
      });
      setSlotData((prev) => prev.filter((el) => el._id !== slot._id));
      setOpenDeleteModal(false);
    } catch (err) {
      setOpenDeleteModal(false);
      showError(err);
      showToast({
        type: "failed",
        msg: "error occured",
      });
    }
  };

  useEffect(() => {
     getCurrentSlot()
      .then((res) => {
       setCurrentPriorityNumber(res.data.data.priority);
      })
      .catch((err) => {
        showError(err);
      });
    getAllSlots()
      .then((res) => {
        const data = res.data.data.map((row, index) => {
          return {
            ...row,
            index: index + 1,
          };
        });
        setSlotData(data);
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
      Header: "Name",
      accessor: "name",
    },
    {
      Header: "Slot/Spot",
      accessor: "is_slot",
      Cell: ({ value }) => (value ? "Slot" : "Spot"),
    },
    {
      Header: "Priority Number",
      accessor: "priority",
    },
    {
      Header: "Delete Slot",
      accessor: "_id",
         Cell: ({ row }) => {
          return(
                  <p
                    className="text-red-400 my-2 cursor-pointer hover:text-red-600"
                    onClick={() => {
                      setSelectedRow(row.original);
                      setOpenDeleteModal(true);
                    }}
                  >
                    Delete
                  </p>
          );
      
            }
        }
  ];
  const isPortrait = useMediaQuery({ query: "(max-width:738px)" });
  return (
    <div className="p-6 py-8">
      <Helmet>
        <title>Slot List | Placement Portal</title>
        {isPortrait && <meta name="viewport" content="width=900" />}
      </Helmet>
      <div className={`${styles.heading} py-2 px-4`}>All Slots/Spots</div>
      <div>
        <CustomTable
          column_header={columns}
          table_data={slotData}
          sortableColumns={true}
          childComponent={
            <div className="flex gap-4 items-center">
            <p className="text-sm">Current Slot Priority Number : {currentPriorityNumber}</p>
            <Button
              text="＋ &nbsp; Add Slot/Spot"
              setOpenModal={setOpenModal}
              openModal={openModal}     
            />
            </div>
          }
        />
      </div>
      <AddSlotModal
        openModal={openModal}
        setOpenModal={setOpenModal}
        title={"Add Slot/Spot"}
        setSlotData={setSlotData}
      />
      <DeleteSlotModal
        handleDelete={handleDelete}
        openModal={openDelModal}
        setOpenModal={setOpenDeleteModal}
        slot={selectedRow}
        setSlotData={setSlotData}
      />
    </div>
  );
};

export default SlotSpot;