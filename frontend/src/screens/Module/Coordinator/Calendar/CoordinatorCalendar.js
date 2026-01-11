import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import DatePicker from "react-datepicker";
import CustomCalendar from "../../../../components/global/CustomCalendar/CustomCalendar";
import Modal from "../../../../components/global/Modal/Modal";
import Select from "react-select";
import { getAllCalenderEvents, postCalendarEvent } from "../../../../api";

const CoordinatorCalendar = () => {
  const authData = useSelector((state) => state.authData.authData);
  const [eventsList, setEventsList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    start: "",
    end: "",
    type: "",
    description: "",
  });
  const [selectedOption, setSelectedOption] = useState(null);

  const options = [
    // { value: "personal", label: "Personal" },
    { value: "general", label: "General" },
    { value: "application", label: "Application" },
    { value: "test", label: "Test" },
  ];

  const handleClick = () => {
    setShowModal(true);
  };

  const handleAddEvent = async () => {
    setEventsList([...eventsList, newEvent]);
    postCalendarEvent(newEvent);
    setNewEvent({
      title: "",
      start: "",
      end: "",
      type: "",
      description: "",
    });
    setShowModal(false);
  };

  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
    setNewEvent({ ...newEvent, type: selectedOption.value });
  };

  useEffect(() => {
    if (eventsList.length == 0) {
      getAllCalenderEvents(authData.token).then((res) => {
        setEventsList(res.data);
        // console.log(eventsList);
      });
    }
  }, []);

  return (
    <div>
      <Modal openModal={showModal} setOpenModal={setShowModal}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginTop: "0.5rem",
            }}
          >
            <label style={{ width: "8rem" }}>Event Name</label>
            <input
              type="text"
              placeholder="Add Title"
              style={{ width: "80%", marginBottom: "1.5rem" }}
              value={newEvent.title}
              onChange={(e) =>
                setNewEvent({ ...newEvent, title: e.target.value })
              }
            />
          </div>
          <div style={{ display: "flex", flexDirection: "row" }}>
            <label
              style={{
                width: "6.5rem",
                marginBottom: "1.5rem",
              }}
            >
              Start
            </label>
            <DatePicker
              placeholderText="Start Date"
              showTimeSelect
              selected={newEvent.start}
              onChange={(start) => setNewEvent({ ...newEvent, start })}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "row" }}>
            <label
              style={{
                width: "6.5rem",
                marginBottom: "1.5rem",
              }}
            >
              End
            </label>
            <DatePicker
              placeholderText="End Date"
              showTimeSelect
              selected={newEvent.end}
              onChange={(end) => setNewEvent({ ...newEvent, end })}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginTop: "0.5rem",
            }}
          >
            <label style={{ width: "6.5rem" }}>Description</label>
            <textarea
              placeholder="Add Description"
              style={{ marginBottom: "1.5rem" }}
              value={newEvent.description}
              onChange={(e) =>
                setNewEvent({ ...newEvent, description: e.target.value })
              }
            />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginTop: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <label style={{ width: "6.5rem" }}>Type</label>
            {/* <select
              id="type"
              name="type"
              onChange={(e) =>
                setNewEvent({ ...newEvent, type: e.target.value })
              }
            >
              <option value="personal">Personal</option>
              <option value="general">General</option>
              <option value="application">Application</option>
              <option value="test">Test</option>
            </select> */}
            <Select
              onChange={handleChange}
              options={options}
              value={selectedOption}
              placeholder="Select Type"
              menuPortalTarget={document.body}
              styles={{ menuPortal: (base) => ({ ...base, zIndex: 1000000 }) }}
            />
          </div>
          <button
            className="w-[6rem] h-[2rem] m-auto flex justify-between items-center text-white bg-[#2164E8] px-3 py-[6px] text-sm font-semibold cursor-pointer"
            onClick={handleAddEvent}
          >
            Add Event
          </button>
        </div>
      </Modal>
      <div className="flex flex-row justify-between items-center w-full pr-8">
        <div
          className="w-[6rem] ml-[2.5rem] mb-[0.5rem] flex justify-between items-center text-white bg-[#2164E8] px-3 py-[6px] text-sm font-semibold cursor-pointer"
          onClick={handleClick}
        >
          New Event
        </div>
        <div className="flex flex-row items-center ml-[2.5rem] mb-[0.5rem] border-slate-300 text-[#383b40] bg-white border px-3 py-[6px] text-sm font-semibold gap-2">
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
      </div>
      <CustomCalendar eventsList={eventsList} />
    </div>
  );
};

export default CoordinatorCalendar;
