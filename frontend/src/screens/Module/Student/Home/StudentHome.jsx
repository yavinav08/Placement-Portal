import React from "react";
import { Accordian } from "./Components/Accordion";
import { JobsApplied } from "./Components/JobsApplied";
import { FeePayment } from "./Components/FeePayment";
// import { CurrentSlot } from "./Components/CurrentSlot";
import { Announcements } from "./Components/Announcements";
import { PreferenceList } from "./Components/PreferenceList";
import { MyProfile } from "./Components/MyProfile";
import { CVUpload } from "./Components/CVUpload";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAnnouncements,
  fetchSavedAnnouncements,
} from "../../../../redux/slices/announcement/announcementActions";
import {
  fetchHomePageData,
  fetchPreferenceList,
} from "../../../../redux/slices/student/studentActions";

const StudentHome = () => {
  const dispatch = useDispatch();
  const authData = useSelector((state) => state.authData.authData);
  const preferenceList = useSelector((state) => state.student.preferenceList);
  React.useEffect(() => {
    dispatch(fetchAnnouncements());
    dispatch(fetchAnnouncements());
    dispatch(fetchHomePageData());
    dispatch(fetchPreferenceList());
  }, []);
  return (
    <div className="w-full px-6 pb-3 mb-2">
      <div className="flex flex-col-reverse md:flex-row min-h-[250px] gap-4 w-full flex-wrap mb-[3%] flex">
        <div className="flex-grow max-w-[31.3rem] h-[300px]">
          <Accordian />
        </div>
        <Announcements authData={authData} />
      </div>
      <div className="w-full flex-wrap flex gap-4 flex">
        {/* <JobsApplied authData={authData} /> */}
        {preferenceList.length != 0 && <PreferenceList authData={authData} />}
        <CVUpload authData={authData} />
        {/* <CurrentSlot/> */}
        <FeePayment authData={authData} />
      </div>
    </div>
  );
};

export default StudentHome;
