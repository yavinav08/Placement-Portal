import styles from "./HeaderLine.module.css";
const HeaderLine = (props) => {
  return (
    <div className="w-full">
      <div className={`${styles.heading} mb-4 mt-4`}>{props.text}</div>
      <div className={`${styles.line} mb-4`}></div>
    </div>
  );
};

export default HeaderLine;
