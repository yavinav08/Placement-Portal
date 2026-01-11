import React from "react";
import Modal from "../../global/Modal/Modal";
import styles from "./SaveChangesModal.module.css";
import { useSelector, useDispatch } from "react-redux";
import { setStudProfSaveOpen } from "../../../redux/slices/modalSlice";
import { updateProfile } from "../../../redux/slices/updateProfile";
import { setAuthdata } from "../../../redux/slices/authSlice";

const SaveChangesModal = ({ setOpenModal, openModal, title, profile,message }) => {
  const { authData } = useSelector((state) => state.authData);
  const { studProfSave } = useSelector((state) => state.modal);
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    // console.log(e);
    e.preventDefault();
    dispatch(setStudProfSaveOpen(false));
    dispatch(updateProfile(profile));
  };
  return (
    <>
      <Modal
        setOpenModal={() => dispatch(setStudProfSaveOpen(!studProfSave))}
        openModal={studProfSave}
        title={title}
      >
        <div className={styles.save_changes_modal}>
          {message?message :<p className={styles.save_changes_modal_text}>
            Do you want to save the changes you have just made?
          </p>}
          <div className={styles.save_changes_modal_buttons}>
            <button
              className={styles.save_changes_modal_nobutton}
              //onClick={() => setOpenModal(false)}
              onClick={() => dispatch(setStudProfSaveOpen(false))}
            >
              Don't Save
            </button>
            <button
              className={styles.save_changes_modal_yesbutton}
              //onClick={() => setOpenModal(false)}
              onClick={handleSubmit}
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default SaveChangesModal;
