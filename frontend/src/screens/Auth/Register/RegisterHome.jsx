import React, { useState } from 'react'
import RecruiterFormFour from './RecruiterFormFour';
import RecruiterFormOne from './RecruiterFormOne';
import RecruiterFormThree from './RecruiterFormThree';
import RecruiterFormTwo from './RecruiterFormTwo';

function RegisterHome() {
  const [registrationStep,setRegistrationStep] =  useState(0);
  const [descFile,setDescFile] = useState(null);
  const incrementStep = ()=>{
      setRegistrationStep(step=>(step+1)%4);
  }

  const decrementStep = ()=>{
     setRegistrationStep(step=>(step-1)%4);
  }
  
  const registrationSteps = [
      <RecruiterFormOne goNext={incrementStep} goPrev={decrementStep}/>,
      <RecruiterFormTwo goNext={incrementStep} setDescFile={setDescFile}  goPrev={decrementStep} descFile={descFile}/>,
      <RecruiterFormThree goNext={incrementStep} goPrev={decrementStep}/>,
      <RecruiterFormFour descFile={descFile} goNext={incrementStep} goPrev={decrementStep} setRegistrationStep={setRegistrationStep}/>
  ]

  return registrationSteps[registrationStep]
}

export default RegisterHome