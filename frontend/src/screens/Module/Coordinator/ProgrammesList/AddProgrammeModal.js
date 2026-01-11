import React, { useState } from "react";
import Modal from "../../../../components/global/Modal/Modal";
import CustomSelect from "../../../../components/global/CustomSelect/CustomSelectComponent";
import InputField from "../../../../components/global/input/CustomInput";
import styles from "./AcademicsScreen.module.css";
import axios from "axios";
import showToast, { showError } from "../../../../utils/showToast";
import { AddProgramme } from "../../../../api";

const AddProgrammeModal = ({
  openModal,
  setOpenModal,
  title,
  setProgramData,
}) => {
  const [programme, setProgramme] = useState(null);
  const [department, setDepartment] = useState(null);
  const [discipline, setDiscipline] = useState(null);
  const [notstate1, setNotstate1] = useState(false);
  const [notstate2, setNotstate2] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const major = document.getElementById("Major").checked;
    const minor = document.getElementById("Minor").checked;
    if (!programme || !department || !discipline || (!major && !minor)) {
      if (!programme || !department || !discipline) {
        setNotstate1(true);
      } else {
        setNotstate1(false);
      }
      // console.log(major, minor);
      if (!major && !minor) {
        setNotstate2(true);
      } else {
        setNotstate2(false);
      }

      return;
    }

    setNotstate2(false);
    setNotstate1(false);
    try {
      const res = await AddProgramme(
        programme,
        department,
        discipline,
        major,
        minor
      );
      setProgramData((prev) => [
        ...prev,
        {
          ...res.data.data,
          index: prev.length + 1,
        },
      ]);
      setOpenModal(false);
      showToast({ msg: "Programme Added Successfully", type: "success" });
    } catch (err) {
      showError(err);
    }
  };

  const programmeOptions = [
    { value: "B.Tech", label: "B.Tech" },
    { value: "B.Des", label: "B.Des" },
    { value: "M.Tech", label: "M.Tech" },
    { value: "MBA", label: "MBA" },
    { value: "M.Des", label: "M.Des" },
    { value: "M.Sc.", label: "M.Sc." },
    { value: "M.A.", label: "M.A." },
    { value: "M.S.(R)", label: "M.S.(R)" },
    { value: "Ph.D.", label: "Ph.D." },
  ];

  return (
    <>
      <Modal openModal={openModal} setOpenModal={setOpenModal} title={title}>
        <div className={styles.add_programme_form}>
          <div className={styles.add_programme_details}>
            <CustomSelect
              label={"Programme"}
              value={programmeOptions.find((el) => el.value === programme)}
              isLabel={true}
              multi={false}
              options={programmeOptions}
              className={styles.add_programme_details_input}
              selectClassName={styles.select_styling}
              onChange={setProgramme}
              isRequired={true}
              defaultValue={programme}
            />
          </div>
          <form>
            <div className={styles.add_programme_details}>
              <InputField
                type={"text"}
                value={department ? department : ""}
                label={"Department"}
                placeholder={"Type department name"}
                classNameDiv={styles.add_programme_details_input}
                classNameInput={styles.add_programme_details_input_input}
                classNameError={styles.add_programme_details_input_error}
                isRequired={true}
                onChange={setDepartment}
              />
            </div>
            <div className={styles.add_programme_details}>
              <InputField
                type={"text"}
                value={discipline ? discipline : ""}
                label={"Discipline"}
                placeholder={"Type discipline name"}
                classNameDiv={styles.add_programme_details_input}
                classNameInput={styles.add_programme_details_input_input}
                classNameError={styles.add_programme_details_input_error}
                isRequired={true}
                onChange={setDiscipline}
              />
            </div>
          </form>
          <div className={styles.major_minor}>
            <div className={styles.major_minor_checkbox}>
              <input type="checkbox" id="Major" value="Major" />
              <label for="vehicle1">Major</label>
            </div>

            <div className={styles.major_minor_checkbox}>
              <input type="checkbox" id="Minor" value="Minor" />
              <label for="vehicle2">Minor</label>
            </div>
          </div>
          <div className={styles.add_programme_errors}>
            {notstate1 && <p>Please fill all required fields</p>}
            {notstate2 && <p>Please select either major or minor</p>}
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

export default AddProgrammeModal;
