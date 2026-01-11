import React, { useState } from "react";
import { updatePreferenceList } from "../../../../../api/studentApi";
import { updatePreferenceList as stateUpdatePreferenceList } from "../../../../../redux/slices/authSlice";
import showToast, { showError } from "../../../../../utils/showToast";
export const SaveModal = ({ setOpenModal, jobs }) => {
  const [loading, setLoading] = useState(false);
  const handleUpdate = (e) => {
    setLoading(true);
    const preference_list = jobs.map((job) => job._id);
    updatePreferenceList(preference_list)
      .then(() => {
        stateUpdatePreferenceList(preference_list);
        setLoading(false);
        setOpenModal(false);
        showToast({ msg: "Preference list updated!" });
      })
      .catch((e) => {
        setOpenModal(false);
        setLoading(false);
        showError(e);
      });
  };
  return (
    <div className="mt-10 flex flex-col justify-between h-24 w-[480px]">
      <div>Do you want to save the changes you have just made?</div>
      <div className="flex justify-end">
        <button
          className="border border-black rounded-sm p-2 px-5 hover:bg-black hover:text-white"
          onClick={() => setOpenModal(false)}
        >
          {" "}
          Don't save{" "}
        </button>
        {loading ? (
          <button className="ml-2 border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 px-5">
            Loading...
          </button>
        ) : (
          <button
            className="ml-2 border border-blue-600 rounded-sm bg-blue-600 hover:bg-blue-700 text-white p-2 px-5"
            onClick={handleUpdate}
          >
            {" "}
            Save{" "}
          </button>
        )}
      </div>
    </div>
  );
};
