import React, { useState, useEffect } from "react";
import styles from "./PreferenceList.module.css";
import {
  DragDropContext,
  Droppable,
  OnDragEndResponder,
  Draggable,
} from "react-beautiful-dnd";
import { showError } from "../../../../utils/showToast";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const JobList = ({ jobs, setJobs }) => {
  const authData = useSelector((state) => state.authData.authData);
  const changeStyle = (e) => {
    e.target.classList.remove(styles.company_name);
    e.target.classList.add(styles.company_name_click);
  };

  const onDragEnd = (result) => {
    // dropped outside the list
    if (isDeadlinePassed) {
      showError({
        type: "error",
        msg: "Deadline to change preference list is now over!!",
      });
      return;
    }
    if (!result.destination || !result.source) return;
    if (
      (result.destination.droppableId === result.source.droppableId &&
        result.destination.index) === result.source.index
    )
      return;
    const newJobs = Array.from(jobs);
    const [reorderedItem] = newJobs.splice(result.source.index, 1);
    newJobs.splice(result.destination.index, 0, reorderedItem);
    setJobs(newJobs);
  };

  const isDeadlinePassed =
    authData?.deadlines?.preference_list_deadline &&
    new Date() > new Date(authData?.deadlines?.preference_list_deadline);
  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable-list">
          {(provided) => (
            <div
              className={styles.preference_list_names}
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {jobs.map((job, index) => (
                <div className="cursor-pointer">
                  <Draggable
                    draggableId={index.toString()}
                    index={index}
                    key={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        className={
                          styles.preference_list_name + " cursor-pointer"
                        }
                        ref={provided.innerRef}
                        {...(!isDeadlinePassed
                          ? {
                              ...provided.draggableProps,
                              ...provided.dragHandleProps,
                            }
                          : {})}
                      >
                        <div className={styles.sRno}>{index + 1}.</div>
                        <div className="flex items-center grow justify-between bg-[#EFF6FC] px-2 rounded">
                          <div className="p-2">
                            {`${job.company.company_name} - ${job.job_designation}`}
                          </div>
                          <svg
                            width="12"
                            height="10"
                            viewBox="0 0 8 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M0.732712 0.206009C1.03263 -0.0796824 1.50737 -0.0681452 1.79306 0.231777L6.79439 5.48224C7.07032 5.77191 7.07032 6.22715 6.79439 6.51682L1.79306 11.7673C1.50737 12.0672 1.03263 12.0787 0.732712 11.7931C0.432789 11.5074 0.421253 11.0326 0.706944 10.7327L5.21553 5.99953L0.706944 1.26636C0.421253 0.966434 0.43279 0.4917 0.732712 0.206009Z"
                              fill="#1E2532"
                            />
                          </svg>
                        </div>
                        <div className={styles.drag_icon}>
                          <Link
                            to={`/student/job-application/view/${job._id}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <svg
                              width="16"
                              height="12"
                              viewBox="0 0 16 12"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M0 1.25C0 0.835786 0.335786 0.5 0.75 0.5H15.25C15.6642 0.5 16 0.835786 16 1.25C16 1.66421 15.6642 2 15.25 2H0.75C0.335786 2 0 1.66421 0 1.25ZM0 6.25C0 5.83579 0.335786 5.5 0.75 5.5H15.25C15.6642 5.5 16 5.83579 16 6.25C16 6.66421 15.6642 7 15.25 7H0.75C0.335786 7 0 6.66421 0 6.25ZM0.75 10.5C0.335786 10.5 0 10.8358 0 11.25C0 11.6642 0.335786 12 0.75 12H15.25C15.6642 12 16 11.6642 16 11.25C16 10.8358 15.6642 10.5 15.25 10.5H0.75Z"
                                fill="#1E2532"
                              />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    )}
                  </Draggable>
                </div>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </>
  );
};

export default JobList;
