import React, { useState, useEffect } from "react";
import {
  addNewDataField,
  clearDownloadData,
  deleteDataField,
  setDownloadData,
} from "../../redux/slices/bulkDataDownload";
import { useDispatch } from "react-redux";

const BulkDownload = ({ userData, heading, typeOfData }) => {
  const [users, setUsers] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearDownloadData(typeOfData));
  }, []);

  useEffect(() => {
    let users = userData;
    setUsers(
      users.map((d) => {
        return {
          isChecked: d.isChecked,
          id: d.id,
          name: d.name,
        };
      })
    );
  }, [userData]);

  const addtolist = (d, checked) => {
    if (checked)
      dispatch(addNewDataField({ key: d.id, typeOfData: typeOfData }));
    else dispatch(deleteDataField({ key: d.id, typeOfData: typeOfData }));
  };
  return (
    <div className="container my-4">
      <form className="form">
        <div className="form-check pt-[16px] leading-7 pl-[18px] text-xl font-semibold">
          <input
            type="checkbox"
            className="form-check-input"
            name="allSelect"
            checked={!users.some((user) => user?.isChecked !== true)}
            onChange={(e) => {
              let checked = e.target.checked;

              setUsers(
                users.map((d) => {
                  d.isChecked = checked;
                  addtolist(d, checked);
                  return d;
                })
              );
            }}
          />

          <label className="form-check-label pl-[10px]  ms-2">{heading}</label>
        </div>

        <div className="pt-[10px] pl-[18px] font-base leading-5">
          {users.map((d, i) => (
            <div className="form-check" key={i}>
              <input
                type="checkbox"
                checked={d.isChecked}
                onChange={(event) => {
                  let checked = event.target.checked;
                  //addtolist(d,checked);
                  setUsers((prevusers) => {
                    const updatedusers = prevusers.map((data) => {
                      if (d.id === data.id) {
                        addtolist(d, checked);
                        data.isChecked = checked;
                      }
                      return data;
                    });

                    return updatedusers;
                  });
                }}
              />
              <label className="form-check-label pl-[10px] ms-2">
                {d.name}
              </label>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
};

export default BulkDownload;
