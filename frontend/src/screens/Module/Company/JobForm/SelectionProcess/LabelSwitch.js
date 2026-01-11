import styles from "./LabelSwitch.module.css";
import Switch from "react-switch";
import { useEffect, useState } from "react";
import { setSelectionProcess } from "../../../../../redux/slices/jafData/jafSlice";
import { useSelector, useDispatch } from "react-redux";
const LabelSwitch = (props) => {
  const dispatch = useDispatch();
  const [checked, setChecked] = useState(false);
  const jafData = useSelector((state) => state.jaf.jafData);
  const onChange = (checked) => {
    dispatch(setSelectionProcess({ [props.name]: checked }));
    setChecked(checked);
  };

  useEffect(() => {
    if (jafData?.selection_process && jafData?.selection_process[props.name]) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }, [jafData]);

  return (
    <div className={`flex flex-row w-72 items-center my-2`}>
      <div className={styles.text}>{props.text}</div>
      <Switch
        checked={checked}
        onChange={onChange}
        onColor="#2164E8"
        handleDiameter={12}
        className="ml-auto"
        width={40}
        height={20}
        checkedIcon={false}
        uncheckedIcon={false}
      />
      <div className={`${styles.text} ml-2`}>{checked ? "Yes" : "No"}</div>
    </div>
  );
};

export default LabelSwitch;
