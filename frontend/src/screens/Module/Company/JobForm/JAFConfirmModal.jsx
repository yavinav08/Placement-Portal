import React from "react";
import Modal from "../../../../components/global/Modal/Modal";
import styles from "./JAFModal.module.css";


const ConfirmJAFModal = ({ setOpenModal, openModal, title, handleCreate }) => {
  return (
    <>
      <Modal
        setOpenModal={setOpenModal}
        openModal={openModal}
        title={title}
      >
        <div className={styles.save_changes_modal}>
          <p className={styles.save_changes_modal_text}>
            Do you want to create New Job Application Form?
          </p>
          <div className={styles.save_changes_modal_buttons}>
            <button
              className={styles.save_changes_modal_nobutton}
              //onClick={() => setOpenModal(false)}
              onClick={() => setOpenModal(false)}
            >
             Cancel
            </button>
            <button
              className={styles.save_changes_modal_yesbutton}
              //onClick={() => setOpenModal(false)}
              onClick={handleCreate}
            >
              Confirm New JAF
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ConfirmJAFModal;
