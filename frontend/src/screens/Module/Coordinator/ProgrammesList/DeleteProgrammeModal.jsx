import React from "react";
import Modal from "../../../../components/global/Modal/Modal";

import styles from "./AcademicsScreen.module.css";

const DeleteProgrammeModal = ({ openModal, setOpenModal,programme,handleDelete  }) => {
  return (
    <>
      <Modal openModal={openModal} setOpenModal={setOpenModal} title={"Delete Programme?"}>
        <div className={styles.add_programme_form}>
          <p className="text-sm text-slate-500">Are You sure you want to delete Programme ?</p>
          <p className="text-slate-600 text-sm my-2 ">{programme?.programme +"-" + programme?.department + "-"+programme?.discipline} ?</p>
          <div className={styles.add_modal_buttons}>
            <button
              className={styles.add_modal_yesbutton + " bg-red-600"}
              onClick={()=>handleDelete(programme._id)}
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

export default DeleteProgrammeModal;
