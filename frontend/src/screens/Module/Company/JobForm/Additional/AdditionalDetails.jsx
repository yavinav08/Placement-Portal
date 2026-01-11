import React, { useEffect, useState } from "react";
import { EditorState, ContentState, convertToRaw } from "draft-js";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  createJAFAction,
  getJAFAction,
  updateJAFAction,
} from "../../../../../redux/slices/jafData/jafActions";
import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import "../../../../Auth/Register/ProgressBar.css";
import { useDispatch, useSelector } from "react-redux";
import AdditionalDetail from "./AdditionalDetail";
import styles from "./AdditionalDetails.module.css";
import SaveChangesModal from "../../../../../components/Student/Profile/SaveChangesModal";
import { BACKEND_API } from "../../../../../constant";

const AdditionalDetails = () => {
  const jafData = useSelector((state) => state.jaf.jafData);
  const authData = useSelector(state=>state.authData.authData)
  const editable = jafData?.status !== "Approved" || authData?.role ==="coordinator";
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [editorStates, setEditorStates] = useState([EditorState.createEmpty()]);
  const [openpopup, setOpenpopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let changed = [];
    additional.map((k) => {
      if (k.title != null && k.description != null && k.title != "") {
        changed = [...changed, k];
      }
    });
    dispatch(
      updateJAFAction({
        additional: changed,
        is_additional_details_done: true,
      })
    );

    if(authData.role==="coordinator"){
      navigate(`../../jobs/view/${jafData?._id}/details`);
    }else{
      navigate(`../../jobform/view/${jafData?._id}/details`);
    }
  };

  
  const [additional, setAdditional] = useState([
    {
      title: null,
      description: null,
    },
  ]);

  const handleChange = (event, index) => {
    setAdditional((prevState) => {
      let newState = [...prevState];
      newState[index] = {
        ...newState[index],
        title: event.target.value,
      };
      return newState;
    });
  };

  const handleDescriptionChange = (e, i) => {
    setEditorStates((prevStates) => {
      let newStates = [...prevStates];
      newStates[i] = e;
      return newStates;
    });

    setAdditional((prev) => {
      let newState = [...prev];
      newState[i] = {
        ...newState[i],
        description: draftToHtml(convertToRaw(e.getCurrentContent())),
      };
      return newState;
    });
  };

  const newRequirementHandler = () => {
    setAdditional((prevState) => {
      return [...prevState, { title: null, description: null }];
    });

    setEditorStates((prevStates) => {
      return [...prevStates, EditorState.createEmpty()];
    });
  };
  useEffect(() => {
    if (jafData?.additional) {
      //Settting initial state
      let n = jafData.additional.length;
      for (let i = 0; i < n; i++) {
        if (jafData.additional[i]?.description) {
          const contentBlock = htmlToDraft(jafData.additional[i].description);
          if (contentBlock) {
            const contentState = ContentState.createFromBlockArray(
              contentBlock.contentBlocks
            );
            const editorState = EditorState.createWithContent(contentState);
            setEditorStates((prevStates) => {
              let newStates = [...prevStates];
              while (newStates.length < n) {
                newStates = [...newStates, EditorState.createEmpty()];
              }
              newStates[i] = editorState;
              return newStates;
            });
          }
        }
      }
      setAdditional(jafData?.additional);
    }
  }, [jafData?.additional]);

  return (
    <>
      <div className="flex flex-col">
        <div className="w-full my-4 max-w-[1129px] grid  text-sm bg-white ">
          <form onSubmit={handleSubmit} className="w-full h-full grid px-8">
            <div className="w-full flex flex-row py-4">
              <div className="font-bold text-sm mt-2">
                Details for job designation of: {jafData?.job_designation}
              </div>
            </div>
            {editorStates.map((editorState, index) => {
              return (
                <AdditionalDetail
                  title={additional[index]?.title}
                  handleChange={handleChange}
                  handleDescriptionChange={handleDescriptionChange}
                  description={additional[index]?.description}
                  editorState={editorState}
                  index={index}
                  key={index}
                  editable={editable}
                />
              );
            })}

            <div className={`${styles.text}`}>
              Add another additional requirements
            </div>
            <div>
              {editable&&
              <button
                type="button"
                className={`${styles.btn} px-4 py-2`}
                onClick={newRequirementHandler}
              >
                <div className="flex gap-2 items-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.25 13.25C6.25 13.6642 6.58579 14 7 14C7.41421 14 7.75 13.6642 7.75 13.25V7.75H13.25C13.6642 7.75 14 7.41421 14 7C14 6.58579 13.6642 6.25 13.25 6.25H7.75V0.75C7.75 0.335786 7.41421 0 7 0C6.58579 0 6.25 0.335786 6.25 0.75V6.25H0.75C0.335786 6.25 0 6.58579 0 7C0 7.41421 0.335786 7.75 0.75 7.75H6.25V13.25Z"
                      fill="#212121"
                    />
                  </svg>
                  <div>New Requirement</div>
                </div>
              </button>}
            </div>

            <div className="flex items-center justify-between  w-full h-full mb-10 mt-6">
              <button
                type="Submit"
                className="bg-blue-700 border rounded-sm px-5 py-2 text-white"
              >
                {editable ? "Complete & Preview":"View"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <SaveChangesModal
        setOpenModal={setOpenpopup}
        openModal={openpopup}
        title={"Save Changes"}
      />
    </>
  );
};
export default AdditionalDetails;
