import { useEffect, useReducer, useRef, useState } from "react";
import styles from "./Degree.module.css";
import Table from "./Table";
const Degree = (props) => {
  const [opened, setOpened] = useState(props.opened || false);
  // console.log(props.branches);
  const [allTrue, setAllTrue] = useState(true);
  let branchAvail = {};
  props.branches.map((br) => {
    branchAvail[br._id] = {
      major: br.major,
      minor: br.minor,
    };
  });
  let hiddenClass = props.viewMode ? "hidden" : "";

  // console.log(props.eligibility);
  useEffect(() => {
    if (allTrue) {
      Object.keys(branchAvail).map((br) => {
        if (
          branchAvail[br].major &&
          props.eligibility[br]?.major?.allowed === false
        ) {
          setAllTrue(false);
          return;
        }
        if (
          branchAvail[br].minor &&
          props.eligibility[br]?.minor?.allowed === false
        ) {
          setAllTrue(false);
          return;
        }
      });
    }
    // inputRef.current.defaultChecked = allTrue;
    // console.log("here");
  });

  const inputRef = useRef();

  // console.log("alltrue",props.name ,allTrue);
  return (
    <>
      <div className={`flex flex-row items-center my-1`}>
        <div
          className="flex flex-row items-center"
          onClick={() => {
            setOpened(!opened);
          }}
        >
          <svg
            className={opened ? "rotate-180" : ""}
            width="16"
            height="9"
            viewBox="0 0 16 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 8.94531L0.195312 1.14062L1.14062 0.195312L8 7.05469L14.8594 0.195312L15.8047 1.14062L8 8.94531Z"
              fill="#8D9096"
            />
          </svg>
          <div className={`${styles.name} ml-6`}>{props.name}</div>
        </div>
        <div className="ml-auto flex flex-row">
          <input
            className={`${styles.checkbox} ${hiddenClass}`}
            type={"checkbox"}
            checked={allTrue}
            ref={inputRef}
            onChange={(e) => {
              props.setEligibility((prev) => {
                let newState = { ...prev };
                Object.keys(branchAvail).map((br) => {
                  newState[br] = {
                    ...newState[br],
                    major: {
                      ...newState[br]?.major,
                      allowed: e.target.checked && branchAvail[br].major,
                    },
                    minor: {
                      ...newState[br]?.minor,
                      allowed: e.target.checked && branchAvail[br].minor,
                    },
                  };
                });
                return newState;
              });
              setAllTrue(e.target.checked);
            }}
          ></input>
          <div className={`${styles.text} ml-4 ${hiddenClass}`}>
            Select all offered disciplines
          </div>
          <div className={`${styles.text} ml-8 ${hiddenClass}`}>
            Minimum CPI for selected disciplines
          </div>
          <input
            className={`${styles.cpi} ml-5 ${hiddenClass}`}
            placeholder={"0.00"}
            type="number"
            step="0.01"
            onChange={(e) => {
              props.setEligibility((prev) => {
                let newState = { ...prev };
                Object.keys(branchAvail).map((br) => {
                  newState[br] = {
                    ...newState[br],
                    major: {
                      ...newState[br]?.major,
                      cpi_cutoff:
                        prev[br]?.major && prev[br]?.major?.allowed
                          ? e.target.value
                          : 0.0,
                    },
                    minor: {
                      ...newState[br]?.minor,
                      cpi_cutoff:
                        prev[br]?.minor && prev[br]?.minor?.allowed
                          ? e.target.value
                          : 0.0,
                    },
                  };
                });
                return newState;
              });
            }}
          ></input>
        </div>
      </div>
      <Table
        branches={props.branches}
        hidden={!opened}
        eligibility={props.eligibility}
        setEligibility={props.setEligibility}
        viewMode={props.viewMode}
      />
      <hr className="my-1"></hr>
    </>
  );
};

export default Degree;
