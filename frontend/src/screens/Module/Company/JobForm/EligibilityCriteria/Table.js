import CustomTable from "../../../../../components/global/CustomTable/CustomTable";
import styles from "./Degree.module.css";
import { useDispatch, useSelector } from "react-redux";

const Table = ({ branches, hidden, eligibility, setEligibility, viewMode }) => {
  let disabledMode = viewMode ? "disabled" : "";

  const getMajorChecked = (row) => {
    return (
      eligibility[row.original._id]?.major &&
      eligibility[row.original._id]?.major?.allowed
    );
  };

  const getMinorChecked = (row) => {
    return (
      eligibility[row.original._id]?.minor &&
      eligibility[row.original._id]?.minor?.allowed
    );
  };

  const getMajorCPI = (row) => {
    return (
      eligibility[row.original._id]?.major &&
      eligibility[row.original._id]?.major?.cpi_cutoff
    );
  };

  const getMinorCPI = (row) => {
    return (
      eligibility[row.original._id]?.minor &&
      eligibility[row.original._id]?.minor?.cpi_cutoff
    );
  };

  const columns = [
    {
      Header: "ID",
      accessor: "index",
    },
    {
      Header: "Department",
      accessor: "department",
    },
    {
      Header: "Discipline",
      accessor: "discipline",
    },
    {
      Header: "Major",
      accessor: "major",
      Cell: ({ value, row, actions }) => {
        return (
          <input
            type="checkbox"
            checked={actions.getDefaultAction(row)}
            style={{ width: "18px", height: "18px" }}
            disabled={disabledMode || !value}
            onChange={(e) => {
              // console.log("eligibility",eligibility)
              setEligibility((prev) => {
                let newState = { ...prev };
                newState[row.original._id] = {
                  ...newState[row.original._id],
                  major: {
                    ...newState[row.original._id]?.major,
                    allowed: e.target.checked,
                  },
                };
                return newState;
              });
            }}
          ></input>
        );
      },
    },
    {
      Header: "Minimum CPI",
      accessor: "major_cpi",
      Cell: ({ row, actions }) => {
        return (
          <input
            className={`${styles.cpi}`}
            type="number"
            step="0.01"
            value={actions.getMajorCPI(row)}
            disabled={disabledMode || !row.original.major}
            placeholder={"0.00"}
            onChange={(e) => {
              // console.log(e);
              setEligibility((prev) => {
                let newState = { ...prev };
                newState[row.original._id] = {
                  ...newState[row.original._id],
                  major: {
                    ...newState[row.original._id]?.major,
                    cpi_cutoff: parseFloat(e.target.value),
                  },
                };
                return newState;
              });
            }}
          ></input>
        );
      },
    },
    {
      Header: "Minor",
      accessor: "minor",
      Cell: ({ value, row, actions }) => {
        return (
          <input
            type="checkbox"
            checked={actions.getMinorChecked(row)}
            style={{ width: "18px", height: "18px" }}
            disabled={disabledMode || !value}
            onChange={(e) => {
              setEligibility((prev) => {
                let newState = { ...prev };
                newState[row.original._id] = {
                  ...newState[row.original._id],
                  minor: {
                    ...newState[row.original._id]?.minor,
                    allowed: e.target.checked,
                  },
                };
                return newState;
              });
            }}
          ></input>
        );
      },
    },
    {
      Header: "Minimum CPI",
      accessor: "minor_cpi",
      Cell: ({ row, actions }) => {
        return (
          <input
            className={`${styles.cpi}`}
            type="number"
            step="0.01"
            value={actions.getMinorCPI(row)}
            disabled={disabledMode || !row.original.minor}
            placeholder={"0.00"}
            onChange={(e) => {
              // console.log(e);
              setEligibility((prev) => {
                let newState = { ...prev };
                newState[row.original._id] = {
                  ...newState[row.original._id],
                  minor: {
                    ...newState[row.original._id]?.minor,
                    cpi_cutoff: parseFloat(e.target.value),
                  },
                };
                return newState;
              });
            }}
          ></input>
        );
      },
    },
  ];
  branches = branches.map((br, ind) => {
    return { ...br, index: ind + 1 };
  });
  return (
    <div className={hidden ? "hidden" : ""}>
      <CustomTable
        column_header={columns}
        perPage={100}
        table_data={branches}
        disableSearch={true}
        disablePagination={true}
        actions={{
          getDefaultAction: getMajorChecked,
          getMinorChecked,
          getMajorCPI,
          getMinorCPI,
        }}
      />
    </div>
  );
};

export default Table;
