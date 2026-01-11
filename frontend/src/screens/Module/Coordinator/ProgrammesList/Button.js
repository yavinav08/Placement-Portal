import React, { useState } from "react";
import styles from "./Button.module.css";

const Button = (props) => {
  const { openModal, setOpenModal } = props;
  return (
    <button className={styles.btn} onClick={() => setOpenModal(!openModal)}>
      {props.text}
    </button>
  );
};

export default Button;
