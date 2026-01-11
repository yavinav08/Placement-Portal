import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_API } from "../../../../../constant";
import { showError } from "../../../../../utils/showToast";
import Dropdown from "react-dropdown"
export const TopBarContent = ({ authData,_onSelect,options,defaultOption }) => {
  const [profileNum, setProfileNum] = useState(authData.max_profiles || 55);
  useEffect(() => {
    axios
      .get(`${BACKEND_API}/student/homepage`, {
        withCredentials: true,
      })
      .then((response) => {
        const data = response.data;
        // console.log(data);
        if (data.status == "success") {
          if (data.data.profile.max_profiles) {
            setProfileNum(data.data.profile.max_profiles);
          }
        } else {
          showError({ response: response });
        }
      })
      .catch((error) => {
        showError(error);
      });
  }, []);

  return (
    <div className="flex justify-start items-center my-4 bg-white">

      <p className="text-[12px] text-[#0c0e13] font-[600] mr-5">
        Jobs applied: {authData?.jobs_applied?.length}
      </p>

      <p className="text-[12px] text-[#0c0e13] font-[600] mr-5">
        Remaining Job Applications: {profileNum-authData?.jobs_applied?.length}
      </p>
    </div>
  );
};
