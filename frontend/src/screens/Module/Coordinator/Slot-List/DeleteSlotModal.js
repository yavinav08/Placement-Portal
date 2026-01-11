import React from "react";
import Modal from "../../../../components/global/Modal/Modal";

import styles from "../ProgrammesList/AcademicsScreen.module.css";

const DeleteSlotModal = ({ handleDelete,openModal, setOpenModal,slot,setSlotData}) => {
  return (
    <>
      <Modal openModal={openModal} setOpenModal={setOpenModal} title={"Delete Slot/Spot?"}>
        <div className={styles.add_programme_form}>
          <p className="text-sm text-slate-500">Are You sure you want to delete {slot?.name}?</p>
          <div className={styles.add_modal_buttons}>
            <button
              className={styles.add_modal_yesbutton + " bg-red-600"}
              onClick={()=>handleDelete(slot)}
            >
             Delete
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

export default DeleteSlotModal;