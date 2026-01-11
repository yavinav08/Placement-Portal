import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import { useSelector } from "react-redux";
import moment from "moment";
import Modal from "../Modal/Modal";
import { deleteCalendarEvent} from "../../../api";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "./CustomCalendar.css";

const localizer = momentLocalizer(moment);

const CustomCalendar = (props) => {
  const [openModal, setOpenModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalStart, setModalStart] = useState("");
  const [modalId, setModalId] = useState(null);
  const [modalContent, setModalContent] = useState("");
  const authData = useSelector((state) => state.authData.authData);
  const handleClick = (e) => {
    setModalTitle(e.title);
    setModalStart(e.start.toLocaleString());
    setModalId(e.id);
    if (e.data?.description) {
      setModalContent(e.data.description);
    } else {
      setModalContent("");
    }
    setOpenModal(true);
  };

  const handleDelete = () => {
    deleteCalendarEvent({ _id: modalId });
    setOpenModal(false);
    setModalId(null);
    setModalTitle("");
    setModalStart("");
    setModalContent("");
    window.location.reload();
  };

  const formattedEvents = props.eventsList.map((event) => ({
    title: event.title,
    start: new Date(event.start),
    end: new Date(event.end),
    id: event._id?event._id:null,
    data: {
      type: event.type,
      description: event.description,
    },
  }));

  const components = {
    event: (props) => {
      const eventType = props?.event?.data?.type;
      let backgroundColor = "#5D5FEF";
      switch (eventType) {
        case "personal":
          backgroundColor = "#5D5FEF";
          break;
        case "general":
          backgroundColor = "#62a210";
          break;
        case "application":
          backgroundColor = "#9D5DEF";
          break;
        case "test":
          backgroundColor = "#ff9500";
          break;
      }
      return (
        <div
          style={{
            backgroundColor: backgroundColor,
            height: "100%",
            padding: "0.15rem",
            borderRadius: "0.2rem",
            fontSize: "14px",
          }}
        >
          {props.title}
        </div>
      );
    },
  };

  return (
    <div
      style={{
        marginLeft: "0.5rem",
        padding: "0 2rem",
      }}
    >
      <Calendar
        localizer={localizer}
        events={formattedEvents}
        components={components}
        style={{ backgroundColor: "white", height: "92vh", padding: "2rem" }}
        onSelectEvent={handleClick}
      />
      <Modal openModal={openModal} setOpenModal={setOpenModal}>
        <div style={{ minWidth: "10rem" }}>
          <div className="calendar-modal-title">{modalTitle}</div>
          <div className="calendar-modal-date">Time: {modalStart}</div>
          <div className="calendar-modal-description">{modalContent}</div>
          {authData?.role === "coordinator"&&(
          <div
            className="w-[7rem] mb-[0.5rem] text-white bg-[#f43e3e] px-3 py-[6px] text-sm font-semibold cursor-pointer"
            onClick={handleDelete}
          >
            Delete Event
          </div>)}
        </div>
      </Modal>
    </div>
  );
};

export default CustomCalendar;
