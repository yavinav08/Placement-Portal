import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import CustomCalendar from '../../../../components/global/CustomCalendar/CustomCalendar';
import { getCalenderEvents } from '../../../../api/studentApi';
const myEventsList = [
  {
    title: 'Specific Deadline',
    start: '2023-08-15T00:00:00.000Z',
    end: '2023-08-15T00:00:00.000Z',
    data: {
      type: 'personal',
      description: 'This is a description',
    },
  },
  {
    title: 'General Deadline',
    start: '2023-08-15T00:00:00.000Z',
    end: '2023-08-15T00:00:00.000Z',
    data: {
      type: 'general',
    },
  },
  {
    title: 'Conference Call',
    start: '2023-08-20T14:30:00.000Z',
    end: '2023-08-20T15:30:00.000Z',
    data: {
      type: 'application',
    },
  },
  {
    title: 'Holiday',
    start: '2023-08-25T00:00:00.000Z',
    end: '2023-08-25T00:00:00.000Z',
    data: {
      type: 'test',
    },
  },
];

const StudentCalendar = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [eventsList, setEventsList] = useState([]);

  useEffect(() => {
    if (eventsList.length == 0) {
      getCalenderEvents(authData.token).then((res) => {
        setEventsList(res.data);
        // console.log(eventsList);
      });
    }
  }, []);

  return (
    <div>
        <div className="flex flex-row items-center mb-[0.5rem] border-slate-300 text-[#383b40] bg-white border px-3 py-[6px] text-sm font-semibold gap-2 mr-8 w-fit ml-auto">
          <div className=" w-3 h-3 bg-[#62a210]"></div>
          <span className="mr-3">
            General
          </span>
          <div className=" w-3 h-3 bg-[#9D5DEF]"></div>
          <span className="mr-3">
            Application
          </span>
          <div className=" w-3 h-3 bg-[#ff9500]"></div>
          <span className="">
            Test
          </span>
        </div>
      <div>
        <CustomCalendar eventsList={eventsList} />
      </div>
    </div>
  );
};

export default StudentCalendar;
