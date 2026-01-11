import React from 'react'
import { useState, useEffect } from 'react';
import InputField from '../../../components/global/input/CustomInput'
import { Validators } from '../../../utils/validate';
import iitglogo from '../../../assets/pics/iitglogo.png'
import { useSelector, useDispatch } from 'react-redux';
import { Link,useNavigate } from 'react-router-dom';
import { registerRecruiter, add } from '../../../redux/slices/authRegisterSlice';
import InnerHtml from '../../../components/global/InnerHtml';
import '../login.css'
const RecruiterFormFour = ({descFile,setRegistrationStep,goPrev}) => {
    const dispatch = useDispatch();
    const companyData = useSelector((state) => state.companyRegister.data);
    const F_contact_with_code = '+' + companyData.F_code + ' ' + companyData.F_contact_num
    const S_contact_with_code = '+' + companyData.S_code + ' ' + companyData.S_contact_num
    const registered = useSelector((state) => state.companyRegister.registered);
    const navigate = useNavigate();
    const handleSubmit = (e)=>{
        e.preventDefault();
        dispatch(add({
              F_contact: '+' + companyData.F_code + ' ' + companyData.F_contact_num,
              S_contact: '+' + companyData.S_code + ' ' + companyData.S_contact_num,
              emailAllow: isEmailCheckbox
            }));
        dispatch(registerRecruiter(descFile));
    }
    const [isCheckbox,setCheckbox] = useState(true);
    const [isCheckbox2,setCheckbox2] = useState(true);
    const [isEmailCheckbox,setEmailCheckbox] = useState(true);
    const handleClick = () =>{
        setCheckbox(!isCheckbox)
      }
    const handleClick2 = () =>{
        setCheckbox2(!isCheckbox2)
      }
      const handleEmailClick = () =>{
        setEmailCheckbox(!isEmailCheckbox)
      }
  
    useEffect(() => {
        if(registered){
            navigate('/auth/login/recruiter');
        }
      }, [registered]);
    return (
        
        <div className='w-full relative min-h-screen grid place-items-center text-sm bg-img'>
            <div className="whiteout"></div>
            <div className='w-[512px] h-[1050px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.75)] my-4 bg-white snap-y z-10 mb-10'>
                <form onSubmit={handleSubmit} className="w-full h-full grid place-items-center pb-10">
                    <div className='w-full flex flex-col items-center justify-start'>
                        <div className="w-12 h-12 mb-2 mt-2">
                            <img src={iitglogo} alt="" />
                        </div>
                        <div className="font-bold text-3xl mt-2">
                            Recruiter Registration
                        </div>
                        <div className="font-light text-2xl my-5 text-slate-400">
                            PREVIEW AND SUBMIT
                        </div>
                    </div>
                    <div className='flex w-full flex-col'>
                        <div>
                            <div className='flex flex-row justify-between mx-10 mb-2'>
                                <div className='font-bold '>
                                    Login Credentials
                                </div>
                                
                                <div className='text-md text-blue-700 cursor-pointer' onClick={()=>setRegistrationStep(0)}>
                                    Edit
                                </div>
                               
                            </div>
                            <div className='flex h-[1px] bg-slate-300  mx-10'></div>
                            <div className='mb-5'>
                                <div className='flex flex-row mx-10 my-2'>
                                    <div className='w-40 text-semibold font-medium'>
                                        Email ID
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.email}
                                    </div>
                                </div>
                                {/* <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 text-semibold font-medium'>
                                        Password
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.password}
                                    </div>
                                </div>                             */}
                            </div>
                        </div>
                        <div>
                            <div className='flex flex-row justify-between mx-10 mb-2'>
                                <div className='font-bold '>
                                    Company Information
                                </div>
                              
                                <div className='text-md text-blue-700 cursor-pointer' onClick={()=>setRegistrationStep(1)}>
                                    Edit
                                </div>
                                
                            </div>
                            <div className='flex h-[1px] bg-slate-300  mx-10'></div>
                            <div className='mb-5'>
                                <div className='flex flex-row mx-10 my-2'>
                                    <div className='w-40 font-medium'>
                                        Company Name
                                    </div>
                                    <div className='text-slate-500' w-64>
                                    {companyData.company_name}
                                    </div>
                                </div>
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Company Description
                                    </div>
                                    <div className='text-slate-500 flex w-64'>
                                        {descFile ? descFile.name : <InnerHtml html={companyData.company_desc}/>}
                                    </div>
                                </div>
                                 
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Industry Sector
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.industry_sec}
                                    </div>
                                </div>       
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Organization Type
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.organization_type}
                                    </div>
                                </div>
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Postal Address
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.postal_address}
                                    </div>
                                </div>                                     
                            </div>

                        </div>
                        <div>
                            <div className='flex flex-row justify-between mx-10 mb-2'>
                                <div className='font-bold '>
                                    Point of Contact
                                </div>
                              
                                <div className='text-md text-blue-700 cursor-pointer' onClick={()=>setRegistrationStep(2)}>
                                    Edit
                                </div>
                                
                            </div>
                            <div className='flex h-[1px] bg-slate-300  mx-10'></div>
                            <h1 className='mb-2 text-base font-semibold text-emerald-600 mx-10 mt-2'>1st Point of Contact</h1>
                            <div className='mb-5'>
                            <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Full Name
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                        {companyData.F_name}
                                    </div>
                                </div>
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Email ID
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.F_email}
                                    </div>
                                </div>
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Contact No
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {F_contact_with_code}
                                    </div>
                                </div>                            
                            </div>
                            <h1 className='mb-2 text-base font-semibold text-emerald-600 mx-10 mt-2'>2nd Point of Contact (Preferably Head HR)</h1>
                            <div className='mb-5'>
                            <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Full Name
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.S_name} 
                                    </div>
                                </div>
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Email ID
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {companyData.S_email}
                                    </div>
                                </div>
                                <div className='flex flex-row mx-10 mb-2'>
                                    <div className='w-40 font-medium'>
                                        Contact No
                                    </div>
                                    <div className='text-slate-500 w-64'>
                                    {S_contact_with_code}
                                    </div>
                                </div>                            
                            </div>
                        </div>


                    </div>
                    <div className='mx-10 mt-5'>
                    If the information shown above is correct, click on the button below to complete your registration. You will receive a confirmartion regarding your registration on your email soon. 
                    </div>
                    <div className="flex flex-col">
                        <div className="mt-5 mx-10">
                            <input type="checkbox" id="agree" name="agree" checked={isCheckbox} onClick={handleClick} className="mr-2"/>
                            <label for="agree" className="w-full">I hereby confirm I have read and I agree to the Placement Policy of IIT Guwahati. Click <a href="https://drive.google.com/file/d/1T1ap6qySc9OUkXPQZQgbhvGLE8puDRTO/view" className='text-blue-600 underline' target="__blank">here</a> to read the Placement policy</label>
                        </div>
                        <div className="mt-5 mx-10">
                            <input type="checkbox" id="agree" name="agree" checked={isCheckbox2} onClick={handleClick2} className="mr-2"/>
                            <label for="agree" className="w-full">I hereby confirm I have read and I agree to the AIPC Guidelines. Click <a href="https://drive.google.com/file/d/1pmnIfu2bDCcQBWCggmWIJkBHkwUm7oOj/view?usp=sharing" className='text-blue-600 underline' target="__blank">here</a> to read the AIPC Guidelines</label>
                        </div>
                        <div className="mt-5 mx-10">
                            <input type="checkbox" id="agreeEmail" name="agreeEmail" checked={isEmailCheckbox} onClick={handleEmailClick} className="mr-2"/>
                            <label for="agreeEmail" className="w-full">Send Confirmation mail.</label>
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-center px-12 w-full h-full my-5">
                        <button className='bg-blue-700 border rounded-sm px-5 py-2 w-full text-white disabled:bg-gray-300' disabled = {!(isCheckbox && isCheckbox2)}>
                            Register as new recruiter
                        </button>
                    </div>
                    
                </form>
            </div>
        </div>
      )
}
export default RecruiterFormFour