import { useState } from "react";
import { useSelector } from "react-redux";
import { BACKEND_API } from "../../../../../api";
export const ApplyModal = ({
  jobData,
  value,
  loading,
  setOpenModal,
  handleApply,
}) => {
  const [checked, setChecked] = useState(null);
  const authData = useSelector((state) => state.authData.authData);
  const onChange = (e) => {
    setChecked(e.target.value);
  };
  return (
    <div className="mt-10 flex flex-col justify-between h-80 w-96">
      <div>
        <div className="font-semibold text-sm leading-5 text-[#353b47]">
          Company Name
        </div>
        <div className="font-semibold text-base leading-6 text-[#1e2532]">
          {value.row.company?.company_name}
        </div>
      </div>
      <div>
        <div className="font-semibold text-sm leading-5 text-[#353b47]">
          Designation
        </div>
        <div className="font-semibold text-base leading-6 text-[#1e2532]">
          {value.row.job_designation}
        </div>
      </div>
      <div>
        <div className="font-semibold text-sm leading-5 text-[#353b47] mb-2">
          Choose CV to apply with
        </div>
        <form>
          {authData.cv?.tech && (
            <div className="flex items-center mb-2">
              <input
                id="apply-job-cv-1"
                type="radio"
                value={"tech"}
                checked={checked === "tech"}
                onChange={onChange}
                className="w-4 h-4 text-blue-600 bg-gray-100"
              />
              <label
                for="default-radio-1"
                className="ml-2 font-medium text-black-900 dark:text-black-300"
              >
                {"CV1"}

                <a
                  href={authData.cv.tech}
                  className="ml-2 text-blue-600"
                  target="_blank"
                  rel="noreferrer"
                >
                  view
                </a>
              </label>
            </div>
          )}
          {authData.cv?.non_tech && (
            <div className="flex items-center mb-2">
              <input
                id="apply-job-cv-2"
                type="radio"
                checked={checked === "non_tech"}
                onChange={onChange}
                value={"non_tech"}
                className="w-4 h-4 text-blue-600 bg-gray-100 "
              />
              <label
                for="default-radio-1"
                className="ml-2 font-medium text-black-900 dark:text-black-300"
              >
                {"CV2"}

                <a
                  href={authData.cv?.non_tech}
                  className="ml-2 text-blue-600"
                  target="_blank"
                  rel="noreferrer"
                >
                  view
                </a>
              </label>
            </div>
          )}
          {authData.cv?.core && (
            <div className="flex items-center mb-2">
              <input
                id="apply-job-cv-3"
                type="radio"
                value={"core"}
                onChange={onChange}
                checked={checked === "core"}
                className="w-4 h-4 text-blue-600 bg-gray-100"
              />
              <label
                for="default-radio-1"
                className="ml-2 font-medium text-black-900 dark:text-black-300"
              >
                {"CV3"}

                <a
                  href={authData.cv?.core}
                  className="ml-2 text-blue-600"
                  target="_blank"
                  rel="noreferrer"
                >
                  view
                </a>
              </label>
            </div>
          )}
        </form>
      </div>
      <div className="flex justify-end">
        <button
          className="border border-black rounded-sm p-2 w-24 hover:bg-black hover:text-white"
          onClick={() => setOpenModal(false)}
        >
          {""}
          Cancel{" "}
        </button>
        {loading ? (
          <button className="ml-2 border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 w-24">
            Loading...
          </button>
        ) : (
          <button
            className="ml-2 border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 w-24"
            onClick={(event) => handleApply(value.row._id, checked)}
          >
            {" "}
            Apply{" "}
          </button>
        )}
      </div>
    </div>
  );
};
