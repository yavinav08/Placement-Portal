import React from "react";
import Modal from "../../../../components/global/Modal/Modal";
import styles from "./CvVerifyModal.module.css";

const CvVerifyModal = ({
  setOpenModal,
  openModal,
  title,
  handleclick,
  question,
  yesButtontext,
  noButtontext,
}) => {
  const verifycv = () => {
    handleclick();
    setOpenModal(false);
  };
  return (
    <Modal setOpenModal={setOpenModal} openModal={openModal} title={title}>
      <div className={styles.cvverify_modal}>
        <p className={styles.cvverify_modal_text}>{question}</p>
        <div className={styles.cvverify_modal_buttons}>
          <button
            className={styles.cvverify_modal_nobutton}
            onClick={() => setOpenModal(false)}
          >
            {noButtontext}
          </button>
          <button
            className={styles.cvverify_modal_yesbutton}
            onClick={() => verifycv()}
          >
            {yesButtontext}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CvVerifyModal;
