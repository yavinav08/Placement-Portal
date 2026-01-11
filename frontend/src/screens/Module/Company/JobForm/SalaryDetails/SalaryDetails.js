import React, { useEffect, useRef, useState } from "react";
import styles from "./SalaryDetails.module.css";
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
import InputField from "../../../../../components/global/input/CustomInput";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  updateJAFAction,
} from "../../../../../redux/slices/jafData/jafActions";
import { setSalary } from "../../../../../redux/slices/jafData/jafSlice";
import showToast from "../../../../../utils/showToast";

const SalaryDetails = () => {
  const dispatch = useDispatch();
  const jafData = useSelector((state) => state.jaf.jafData);
  const navigate = useNavigate();
  const [salaryFile, setSalaryFile] = useState(null);
  const [salaryCurrency, setSalaryCurrency] = useState("INR");

  const onChange = (key, value, programme = null) => {
    dispatch(setSalary({ programme, key, value }));
  };

  const programmes = [
    "B.Tech",
    "B.Des",
    "M.Tech",
    "M.Des",
    "MBA",
    "M.A.",
    "M.Sc",
    "Ph.D.",
    "MS(R)",
  ];
  const getRow = (programme) => {
    const salaryDetails =
      jafData?.salary?.details?.find((el) => el.programme === programme) || {};

    return (
      <tr key={programme}>
        <td className={styles.salary_td}>{programme}</td>
        <td className={styles.salary_td}>
          <div>
            <InputField
              type={"number"}
              name="ctc"
              placeholder={"0"}
              classNameDiv={styles.div3_input}
              classNameInput={styles.div3_1_input}
              classNameError={styles.div3_input_error}
              extraProps={{ min: 0, defaultValue: salaryDetails.ctc }}
              onEventChange={(e) =>
                onChange(e.target.name, e.target.value, programme)
              }
            />
          </div>
        </td>
        <td className={styles.salary_td}>
          <div>
            <InputField
              type={"number"}
              name="base"
              placeholder={"0"}
              classNameDiv={styles.div3_input}
              classNameInput={styles.div3_1_input}
              classNameError={styles.div3_input_error}
              extraProps={{ min: 0, defaultValue: salaryDetails.base }}
              onEventChange={(e) =>
                onChange(e.target.name, e.target.value, programme)
              }
            />
          </div>
        </td>
        <td className={styles.salary_td}>
          <div>
            <InputField
              type={"number"}
              name="monthly"
              placeholder={"0"}
              classNameDiv={styles.div3_input}
              classNameInput={styles.div3_1_input}
              classNameError={styles.div3_input_error}
              extraProps={{ min: 0, defaultValue: salaryDetails.monthly }}
              onEventChange={(e) =>
                onChange(e.target.name, e.target.value, programme)
              }
            />
          </div>
        </td>
      </tr>
    );
  };

  const renderProgramerRows = () => {
    return programmes.map((programme) => getRow(programme));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let detail = false;
    if (jafData.salary) {
      for (let i = 0; i < jafData.salary.details.length; i++) {
        if (
          jafData.salary.details[i].ctc != 0 ||
          jafData.salary.details[i].base != 0 ||
          jafData.salary.details[i].monthly != 0
        ) {
          detail = true;
        }
      }
    }
    if (!salaryFile && !detail) {
      showToast({ msg: "Provide the salary structure", type: "error" });
      return;
    }
    dispatch(
      updateJAFAction(
        {
          salary:JSON.stringify({ ...jafData.salary }),
          "salary.salary_structure": salaryFile||false,
          is_salary_details_done: true,
        },
        !!salaryFile
      )
    );

    navigate("../selection");
  };
  const currencyOptions = [
    { value: "INR", label: "INR" },
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
    { value: "GBP", label: "GBP" },
    { value: "AUD", label: "AUD" },
    { value: "CAD", label: "CAD" },
    { value: "CHF", label: "CHF" },
    { value: "CNY", label: "CNY" },
    { value: "JPY", label: "JPY" },
    { value: "NZD", label: "NZD" },
    { value: "SEK", label: "SEK" },
    { value: "SGD", label: "SGD" },
    { value: "HKD", label: "HKD" },
    { value: "KRW", label: "KRW" },
    { value: "MXN", label: "MXN" },
    { value: "NOK", label: "NOK" },
    { value: "RUB", label: "RUB" },
    { value: "ZAR", label: "ZAR" },
    { value: "TRY", label: "TRY" },
    { value: "BRL", label: "BRL" },
  ];

  useEffect(() => {
    if (jafData && jafData.salary && jafData.salary.currency) {
      setSalaryCurrency(jafData.salary.currency);
    }
  }, [jafData]);

  return (
    <>
      <div className="flex  flex-col">
        <form
          className="w-full max-w-[1129px] my-4  grid  text-sm bg-white  "
          onSubmit={handleSubmit}
        >
          <div className={styles.div1}>
            Details for job designation of: {jafData?.job_designation}
          </div>
          <div className={styles.div2 + " flex flex-row gap-12 flex-wrap"}>
            <CustomSelect
              isRequired={true}
              label={"Currency"}
              isLabel={true}
              multi={false}
              options={currencyOptions}
              className={styles.div2_select}
              selectClassName={styles.select_styling + " flex-1"}
              value={currencyOptions.find((el) => el.value === salaryCurrency)}
              onChange={(e)=>{setSalaryCurrency(e); onChange("currency", e)}}
            />
            <div className="flex-1">
              <div>
                <p>Add Salary Structure as PDF</p>
                <div className="mt-[0.2rem] flex flex-col flex-wrap">
                  <div>
                    <input
                      type="file"
                      name="file"
                      accept=".pdf"
                      onChange={(e) => setSalaryFile(e.target.files[0])}
                      id="file-upload"
                      hidden
                    />
                    <label
                      htmlFor="file-upload"
                      className={
                        "inline-flex items-center px-4 pl-5 py-2 gap-4 rounded border border-slate-500 cursor-pointer"
                      }
                    >
                      <svg
                        width="13"
                        height="16"
                        viewBox="0 0 13 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1.5 0C1.08579 0 0.75 0.335786 0.75 0.75C0.75 1.16421 1.08579 1.5 1.5 1.5H12C12.4142 1.5 12.75 1.16421 12.75 0.75C12.75 0.335786 12.4142 0 12 0H1.5ZM7.49626 15.3493C7.4466 15.7154 7.13281 15.9976 6.75311 15.9976C6.3389 15.9976 6.00311 15.6618 6.00311 15.2476L6.00249 5.05856L3.02995 8.02601L2.94578 8.09856C2.65202 8.31621 2.23537 8.29171 1.96929 8.02525C1.67661 7.73215 1.67695 7.25728 1.97005 6.96459L6.25962 2.67989C6.33377 2.61512 6.42089 2.56485 6.5169 2.53385L6.59777 2.51072C6.64749 2.50019 6.69837 2.4947 6.74849 2.4947L6.80855 2.49661L6.87781 2.50451L6.99828 2.53462L7.08947 2.57254L7.12589 2.59371L7.21685 2.6523L7.28752 2.71481L11.5303 6.96546L11.6029 7.04964C11.8205 7.34345 11.7959 7.7601 11.5294 8.02612L11.4452 8.09866C11.1514 8.31624 10.7347 8.29165 10.4687 8.02514L7.50249 5.05456L7.50311 15.2476L7.49626 15.3493Z"
                          fill="#212121"
                        />
                      </svg>

                      <span>Upload</span>
                    </label>
                    {!!salaryFile ? (
                      <p className="mt-3 w-64">
                        Uploaded File: {salaryFile.name}
                      </p>
                    ) : (
                      <p></p>
                    )}
                  </div>
                  {jafData?.salary?.salary_structure && (
                    <a
                      href={`${jafData?.salary?.salary_structure}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 font-normal mt-2 block"
                    >
                      View Uploaded File
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className={styles.div3}>
            <table className={styles.salary_table}>
              <thead>
                <tr>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>Progamme</div>
                  </th>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>
                      CTC (per annum)
                      <p className={styles.table_head_p}>
                        Not including one time payments like joining bonus,
                        retention bonus, stock payments etc.
                      </p>
                    </div>
                  </th>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>
                      Base Salary (per annum)
                      <p className={styles.table_head_p}>
                        Including cash components like basic salary, HRA,
                        medical allowance, LTA, conveyance etc.
                      </p>
                    </div>
                  </th>
                  <th className={styles.salary_th}>
                    <div className={styles.table_head}>
                      Monthly Fixed Salary (per month)
                      <p className={styles.table_head_p}>
                        Does not cover benefits like bonus/perk/incentive, other
                        compensation etc.
                      </p>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>{renderProgramerRows()}</tbody>
            </table>
          </div>
          <div className={styles.div4}>
            <InputField
              name={"one_time_bonus"}
              type="number"
              onEventChange={(e) => onChange(e.target.name, e.target.value)}
              extraProps={{
                defaultValue: jafData?.salary?.one_time_bonus,
              }}
              label={"One time bonus (if any)"}
              placeholder={
                "State your one time bonus(if any) to help applicants make an informed descision"
              }
              classNameDiv={styles.div4_input}
              classNameInput={styles.div4_1_input}
              classNameError={styles.div4_input_error}
            />
          </div>
          <div className={styles.div5}>
            <InputField
              isTextArea={true}
              onEventChange={(e) => onChange(e.target.name, e.target.value)}
              extraProps={{
                defaultValue: jafData?.salary?.additional_info,
              }}
              name={"additional_info"}
              label={"Additional Information About Salary (if any):"}
              placeholder={
                "State addititonal information about salary(if any) to help applicants make an informed descision"
              }
              classNameDiv={`${styles.div5_input} `}
              classNameInput={`${styles.div5_1_input}`}
              classNameError={styles.div5_input_error}
            />
          </div>

          <div className="flex items-center justify-between  w-full h-full mb-10 ml-4">
            <button
              className=" bg-blue-700 border rounded-sm px-5 py-2 text-white"
              type="Submit"
              //onClick={() => setSaveModal(!saveModal)}
              //   onClick={handleClick}
            >
              Save and Next
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default SalaryDetails;
