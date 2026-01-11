import moment from "moment";
import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { BACKEND_API, getAnnouncementApi } from "../../../../api";
import InnerHtml from "../../../../components/global/InnerHtml";
import showToast, { showError } from "../../../../utils/showToast";
import styles from "./AnnouncementsDetails.module.css";

const AnnouncementDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState(null);
  const getAnnouncement = async () => {
    try {
      const res = await getAnnouncementApi(id);
      setData(res.data.data);
      showToast({
        type: "success",
        msg: "Announcement Details Fetched",
      });
    } catch (err) {
      showError(err);
    }
  };

  useEffect(() => {
    getAnnouncement();
  }, []);

  const getAttachements = () => {
    return data?.attachments?.map((el, idx) => (
      <div
        className={styles.docattachment}
        key={idx}
        onClick={() =>
          window.open(
            `${el.path}`,
            "_blank"
          )
        }
      >
        <div className={styles.docattachmenticon}>
          <svg
            width="13"
            height="15"
            viewBox="0 0 13 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            // style={{ border: "1px solid black" }}
          >
            <path
              d="M1.28033 7.60876L6.58363 2.30546C7.65757 1.23151 9.39878 1.23151 10.4727 2.30546C11.5467 3.3794 11.5467 5.1206 10.4727 6.19454L4.10876 12.5585C3.6206 13.0467 2.82915 13.0467 2.34099 12.5585C1.85283 12.0703 1.85283 11.2789 2.34099 10.7907L7.99784 5.13388C8.29074 4.84099 8.29074 4.36612 7.99784 4.07322C7.70495 3.78033 7.23008 3.78033 6.93718 4.07322L1.28033 9.73008C0.206388 10.804 0.206388 12.5452 1.28033 13.6192C2.35427 14.6931 4.09548 14.6931 5.16942 13.6192L11.5334 7.2552C13.1931 5.59548 13.1931 2.90452 11.5334 1.2448C9.87365 -0.414932 7.1827 -0.414932 5.52297 1.2448L0.21967 6.5481C-0.0732233 6.84099 -0.0732233 7.31586 0.21967 7.60876C0.512563 7.90165 0.987437 7.90165 1.28033 7.60876Z"
              fill="#2164E8"
            />
          </svg>
        </div>
        <div className={styles.doc}>
          <div className={styles.docname}>{el.filename || "File"}</div>
        </div>
      </div>
    ));
  };

  return (
    <>
      <div className={styles.announcementsdetailspage}>
        <div
          className={styles.gotoannouncement}
          onClick={() => navigate("../Announcements")}
        >
          <svg
            width="8"
            height="12"
            viewBox="0 0 8 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: "0.5rem" }}
          >
            <path
              d="M7.26729 11.794C6.96737 12.0797 6.49263 12.0681 6.20694 11.7682L1.20561 6.51776C0.929683 6.22809 0.929683 5.77285 1.20561 5.48318L6.20694 0.232711C6.49263 -0.0672106 6.96737 -0.0787472 7.26729 0.206944C7.56721 0.492635 7.57875 0.967369 7.29306 1.26729L2.78447 6.00047L7.29306 10.7336C7.57875 11.0336 7.56721 11.5083 7.26729 11.794Z"
              fill="#2164E8"
            />
          </svg>{" "}
          Announcements
        </div>
        <div className={styles.detailspage}>
          <div className={styles.detailsheading}>{data?.subject}</div>
          <div className={styles.detailsdate}>
            {" "}
            {moment.utc(data?.createdAt).format("DD/MM/YYYY")}
          </div>
          <div className={styles.detailsdocs}>{getAttachements()}</div>
          <div className={styles.detailsdescription}>
            <InnerHtml html={data?.description} />
          </div>
        </div>
      </div>
    </>
  );
};

export default AnnouncementDetails;
