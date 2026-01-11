import React, { useState } from "react";
import Modal from "../../../../components/global/Modal/Modal";
import CustomSelect from "../../../../components/global/CustomSelect/CustomSelectComponent";
import InputField from "../../../../components/global/input/CustomInput";
import styles from "../ProgrammesList/AcademicsScreen.module.css";
import axios from "axios";
import showToast, { showError } from "../../../../utils/showToast";
import { AddSlot } from "../../../../api";
import Switch from "react-switch"

const AddSlotModal = ({
  openModal,
  setOpenModal,
  title,
  setSlotData,
}) => {
  const [name, setName] = useState(null);
  const [isSlot, setIsSlot] = useState(false);
  const [priority, setPriority] = useState(null);
  const nameChangeHandler=(e)=>{
    // console.log(e);
     setName(e);
  }
  const isSlotChangeHandler=(e)=>{
    setIsSlot(e);
  }
  const priorityChangeHandler=(e)=>{
    setPriority(e);
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !priority) {
      if (!name) {
        showToast({ msg: "name not set", type: "failed" });
      } else {
        showToast({ msg: "priority not set", type: "failed" });
      }
      return;
    }
    try {
      const res = await AddSlot(
        name,
        isSlot,
        Number(priority)
      );
      setSlotData((prev) => [
        ...prev,
        {
          ...res.data.data,
          index: prev.length + 1,
        },
      ]);
      setOpenModal(false);
      showToast({ msg: "Slot Added Successfully", type: "success" });
    } catch (err) {
      showError(err);
    }
  };
  return (
    <>
      <Modal openModal={openModal} setOpenModal={setOpenModal} title={title}>
        <div className={styles.add_programme_form}>
          <form>
            <div className={styles.add_programme_details}>
              <InputField
                type={"text"}
                label={"Name"}
                placeholder={"Type Name"}
                value={name}
                classNameDiv={styles.add_programme_details_input}
                classNameInput={styles.add_programme_details_input_input}
                classNameError={styles.add_programme_details_input_error}
                isRequired={true}
                onChange={nameChangeHandler}
              />
            </div>
            <div className={styles.add_programme_details}>
              <InputField
                type={"text"}
                value={priority}
                label={"Priority"}
                placeholder={"Priority"}
                classNameDiv={styles.add_programme_details_input}
                classNameInput={styles.add_programme_details_input_input}
                classNameError={styles.add_programme_details_input_error}
                isRequired={true}
                onChange={priorityChangeHandler}
              />
            </div>
              <div className={styles.add_programme_details}>
              <div className={`flex flex-row w-72 items-center my-2`}>
      <div>Is Slot?</div>
      <Switch
        checked={isSlot}
        onChange={isSlotChangeHandler}
        onColor="#2164E8"
        handleDiameter={12}
        className="ml-auto"
        width={40}
        height={20}
        checkedIcon={false}
        uncheckedIcon={false}
      />
      <div className={` ml-2`}>{isSlot ? "Yes" : "No"}</div>
    </div>
            </div>
          </form>
          <div className={styles.add_programme_errors}>
          </div>
          <div className={styles.add_modal_buttons}>
            <button
              className={styles.add_modal_yesbutton}
              onClick={handleSubmit}
            >
              Add
            </button>
            <button
              className={styles.add_modal_nobutton}
              onClick={() => setOpenModal(!openModal)}
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default AddSlotModal;