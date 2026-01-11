import React from "react";
import "./Modal.css";

const Modal = ({ setOpenModal, openModal, children, title }) => {
  const toggleModal = () => {
    setOpenModal(!openModal);
  };

  if (openModal) {
    document.body.classList.add("active-modal");
  } else {
    document.body.classList.remove("active-modal");
  }
  return (
    <>
      {openModal && (
        <>
          <div className="modal">
            <div
              // onClick={toggleModal}
              className="overlay"
            >
              <div className="modal-content">
                <div className="modal-content_header">
                  <h2 className="modal-content_title">{title}</h2>

                  <button className="close_modal" onClick={toggleModal}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 15 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.1016 1.60156L8.20312 7.5L14.1016 13.3984L13.3984 14.1016L7.5 8.20312L1.60156 14.1016L0.898438 13.3984L6.79688 7.5L0.898438 1.60156L1.60156 0.898438L7.5 6.79688L13.3984 0.898438L14.1016 1.60156Z"
                        fill="#1B212D"
                      />
                    </svg>
                  </button>
                </div>
                <div className="modal-content_cotents">{children}</div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Modal;
