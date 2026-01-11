import React, { useEffect, useState } from "react";
import InputField from "../../../../../components/global/input/CustomInput";
import CustomSelect from "../../../../../components/global/CustomSelect/CustomSelectComponent";
import styles from "./CpiScreen.module.css";
import Shape from "../../../../../assets/Shape.svg";
import {useSelector} from "react-redux"
import showToast from "../../../../../utils/showToast";
const CpiScreen = () => {
  const authData = useSelector(state=>state.authData.authData)
  let data = Object.entries(authData?.semester_wise_spi||{}).map((el,idx)=>(
    {
      // name:`Sem ${idx+1} SPI`,
      value:el[1],
      width:"w-full"
    }
  ))
  const [isCheckbox,setCheckbox] = useState(true);
  const handleClick = () =>{
    setCheckbox(!isCheckbox)
  }
  const [isCheckbox2,setCheckbox2] = useState(true);
  const handleClick2 = () =>{
    setCheckbox2(!isCheckbox2)
  }
  const onSubmitDetails = () =>{
    showToast({
      msg: "Submitted all details", type: "success"
    })
  }
  return (
    <>
      <div className={styles.cpi_page}>
        <div className={styles.cpi_page_heading}>
          <h3>Major CPI</h3>
          <div className={styles.cpi_page_sem_cpi}>{authData?.major_cpi || "-"}</div>
        </div>
        {/* {authData?.minor_cpi?(
        <div className={styles.cpi_page_heading}>
          <h3>Minor CPI</h3>
          <div className={styles.cpi_page_sem_cpi}>{authData?.minor_cpi || "-"}</div>
        </div>):<></>} */}
        
        <div className={styles.cpi_page_cpidetails}>
          {
          data?.map((el,idx)=> <div className="py-4">
            
            <div className="text-gray-600">SPI Sem {idx+1}</div>
            <div className="">{el.value || "-"}</div> 
          </div>)
          }
          
          <div className={styles.wrongcpi}>
          <div className={styles.wrongcpi_image}>
            <img src={Shape} alt="shape" />
          </div>

          <div className={styles.wrongcpi_email}>
            CPI / SPI data is non-editable. If you find any data shown above
            wrong, send your query at{" "}
            <a href="mailto:placement@iitg.ac.in">
              placement@iitg.ac.in
            </a>
          </div>
        </div>
          
        </div>
          <div className="w-full my-4">
            <input type="checkbox" id="agree" name="agree" checked={isCheckbox} onClick={handleClick} className="mr-4"/>
          <label for="agree" className="w-full">I hereby confirm that all information provided by me is correct and I shall be liable for consequences if any of data provided turns out to be incorrect. I also confirm that I agree to the Placement Policy of CCD IITG. Click <a href="https://drive.google.com/file/d/1T1ap6qySc9OUkXPQZQgbhvGLE8puDRTO/view" className='text-blue-600 underline' target="__blank">here</a> to read the Placement policy</label>
        </div>

        <div className="w-full my-4">
            <input type="checkbox" id="agree" name="agree" checked={isCheckbox2} onClick={handleClick2} className="mr-4"/>
          <label for="agree" className="w-full">I hereby confirm there is no SDC or IADC against me and I shall be liable for any consequences if there turns out to be any SDC or IADC against me.</label>
        </div>

        <div className={styles.basic_info_details_save}>
          <button
            className={styles.basic_info_details_save_button}
            //onClick={() => setSaveModal(!saveModal)}
            disabled = {!(isCheckbox&&isCheckbox2)}
            onClick={onSubmitDetails}
          >
            Confirm Data
          </button>
        </div>
      </div>
    </>
  );
};

export default CpiScreen;
