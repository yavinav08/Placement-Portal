import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import InputField from "../../../../components/global/input/CustomInput";
import styles from "./Help.module.css";
import showToast, { showError } from "../../../../utils/showToast";
import { BACKEND_API } from "../../../../constant";
import axios from "axios";
import moment from "moment";
import { Helmet } from "react-helmet";

const Help = () => {
  const subject_ref = useRef();
  const query_ref = useRef();
  const authData = useSelector((state) => state.authData.authData);

  const submitQuery = () => {
    const postData = {
      subject: subject_ref.current.value,
      query: query_ref.current.value,
    };
    axios
      .post(
        `${BACKEND_API}/query`,
        { subject: subject_ref.current.value, query: query_ref.current.value },
        {
          withCredentials: true,
        }
      )
      .then((response) => {
        const data = response.data;
        if (data.status === "success") {
          setMyQueries((prev) => [postData, ...prev]);
          subject_ref.current.value = null;
          query_ref.current.value = null;
          showToast({
            msg: "Query submitted successfully!",
            type: "success",
          });
        } else {
          showError({ response: response });
        }
      })
      .catch((error) => {
        showToast({
          msg: "Some Error Occured",
          type: "error",
        });
      });
  };

  const [myqueries, setMyQueries] = useState();
  const [coordinators, setCoordinators] = useState();

  useEffect(() => {
    axios
      .get(`${BACKEND_API}/query`, {
        withCredentials: true,
      })
      .then((response) => {
        const data = response.data;
        if (data.status == "success") {
          setMyQueries(data.data);
        } else {
          showError({ response: response });
        }
      })
      .catch((error) => {
        showError(error);
      });

    axios
      .get(`${BACKEND_API}/coordinator`, {
        withCredentials: true,
      })
      .then((response) => {
        const data = response.data;
        setCoordinators(data.data);
      })
      .catch((error) => {
        showError(error);
      });
  }, []);

  const [navlinks, setNavlinks] = useState("Placement Coordinator Contact");
  const giveNavContent = (nav) => {
    if (nav === "Placement Coordinator Contact") {
      if (coordinators) {
        return coordinators.map((coordinator) => (
          <div className={styles.help_below_contact}>
            <div className={styles.help_below_contact_div1}>
              <div className={styles.contact_name}>{coordinator.name}</div>
              <div className={styles.contact_branch}>
                {coordinator.designation}
              </div>
            </div>
            <div className={styles.help_below_contact_div2}>
              <svg
                width="14"
                height="17"
                viewBox="0 0 14 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.23804 1.06589C5.14642 0.792081 6.11352 1.19479 6.56516 2.01224L6.63939 2.16075L7.30084 3.63213C7.71344 4.54992 7.53307 5.61908 6.85852 6.3496L6.72627 6.48248L5.68292 7.45541C5.49514 7.63298 5.6361 8.32181 6.31625 9.49986C6.92814 10.5597 7.42584 11.0552 7.67083 11.0823L7.71377 11.082L7.76678 11.0716L9.81749 10.4446C10.3842 10.2713 10.9947 10.4487 11.3808 10.8865L11.4725 11.0014L12.8291 12.8815C13.3808 13.6462 13.3199 14.6842 12.7043 15.378L12.5824 15.5039L12.0396 16.018C11.0458 16.9592 9.59446 17.2346 8.32487 16.7231C6.38964 15.9433 4.63174 14.1607 3.03466 11.3945C1.43421 8.62242 0.76998 6.20438 1.06695 4.13565C1.25075 2.85539 2.12398 1.78674 3.32846 1.3462L3.52134 1.28192L4.23804 1.06589Z"
                  fill="#353B47"
                />
              </svg>

              <div className={styles.contact_number}>{coordinator.mobile}</div>
            </div>
            <div className={styles.help_below_contact_div3}>
              <svg
                width="17"
                height="13"
                viewBox="0 0 17 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.7501 3.373V10.5C16.7501 11.8807 15.6308 13 14.2501 13H3.25008C1.86937 13 0.75 11.8807 0.75 10.5V3.373L8.49657 7.93097C8.65304 8.02301 8.84711 8.02301 9.00359 7.93097L16.7501 3.373ZM14.2501 0C15.5371 0 16.597 0.972604 16.7349 2.22293L8.75008 6.91991L0.76526 2.22293C0.903116 0.972604 1.96302 0 3.25008 0H14.2501Z"
                  fill="#353B47"
                />
              </svg>

              <div className={styles.contact_email}>{coordinator.email}</div>
            </div>
          </div>
        ));
      }
    } else {
      return myqueries.map((query) => (
        <div className={styles.query}>
          <div className={styles.query_info}>
            <div className={styles.query_title}>{query.subject}</div>
            <div className={styles.query_content}>{query.query}</div>
          </div>
          <div className={styles.query_date}>
            {moment.utc(query.date).format("DD/MM/YYYY")}
          </div>
        </div>
      ));
    }
  };
  return (
    <>
      <Helmet>
        <title>Help | Placement Portal</title>
      </Helmet>
      <div className={styles.help_page}>
        <div className={styles.help_above}>
          <div className={styles.help_above_heading}>Help</div>
          <div className={styles.help_above_info}>
            Filling query form as{" "}
            <span className="text-[#2164E8] font-semibold">
              {authData.email}
            </span>
            . You will receive a reply in your mailbox soon.
          </div>
          <div className={styles.help_page_extradetails}>
            <div className={styles.help_subject}>
              <InputField
                inputRef={subject_ref}
                type={"text"}
                label={"Subject"}
                placeholder={"Enter Subject"}
                classNameDiv={styles.help_subject_input}
                classNameInput={styles.help_subject_input_input}
                classNameError={styles.help_subject_input_error}
              />
            </div>
            <div className={styles.help_query}>
              <div className={styles.help_querydetails}>
                <label>Your Query</label>
                <textarea
                  ref={query_ref}
                  rows={3}
                  className={styles.help_query_textarea}
                ></textarea>
              </div>
            </div>
          </div>
          <div className={styles.submitquery}>
            <button className={styles.submitquery_button} onClick={submitQuery}>
              Submit Query
            </button>
          </div>
        </div>
        <div className={styles.help_below}>
          <div className={styles.help_below_nav}>
            <div
              className={styles.help_below_nav_head}
              onClick={() => setNavlinks("Placement Coordinator Contact")}
              style={{
                fontSize:
                  navlinks === "Placement Coordinator Contact"
                    ? "16px"
                    : "14px",
                color:
                  navlinks === "Placement Coordinator Contact"
                    ? "#1E2532"
                    : "#494D57",
                borderBottom:
                  navlinks === "Placement Coordinator Contact"
                    ? "2px solid #2164E8"
                    : "none",
              }}
            >
              Placement Coordinator Contact
            </div>
            <div
              className={styles.help_below_nav_head}
              onClick={() => setNavlinks("My Queries")}
              style={{
                fontSize: navlinks === "My Queries" ? "16px" : "14px",
                color: navlinks === "My Queries" ? "#1E2532" : "#494D57",
                borderBottom:
                  navlinks === "My Queries" ? "2px solid #2164E8" : "none",
              }}
            >
              My Queries
            </div>
          </div>
          <div className={styles.help_below_div}>
            {giveNavContent(navlinks)}
          </div>
        </div>
      </div>
    </>
  );
};

export default Help;
