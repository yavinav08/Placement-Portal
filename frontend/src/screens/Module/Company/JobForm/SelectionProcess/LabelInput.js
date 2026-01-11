import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectionProcess } from "../../../../../redux/slices/jafData/jafSlice";
import styles from "./LabelInput.module.css";
const LabelInput = (props) => {
  const dispatch = useDispatch();

  const selection_process = useSelector(
    (state) => state.jaf.jafData?.selection_process
  );
  const onChange = (e) => {
    dispatch(setSelectionProcess({ [props.name]: e.target.value }));
  };

  return (
    <div className="mt-4 mb-2 ">
      <div className={`${styles.label} mb-1`}>{props.label}</div>
      <input
        className={`${styles.input} pl-2`}
        size={80}
        placeholder={props.placeholder}
        onChange={onChange}
        defaultValue={selection_process && selection_process[props.name]}
      ></input>
    </div>
  );
};

export default LabelInput;
