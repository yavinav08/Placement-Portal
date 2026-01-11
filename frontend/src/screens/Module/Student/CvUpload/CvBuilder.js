import React from 'react'
import { Link } from 'react-router-dom'

const CvBuilder = () => {
  return (
    <div className='pt-11 pb-8'>
    <div className='w-full flex flex-col items-center justify-center'>
        {/* <iframe src="https://swc.iitg.ac.in/resume-generator/" width="100%" height="1280">
        </iframe> */}
        <div className="flex items-center justify-center flex-row gap-x-[25%] text-xl w-full mb-4 my-auto">
          <p>Build your CV <br></br><a target='_blank' href = "https://swc.iitg.ac.in/resume-generator/" className="text-blue-600 text-2xl">Here.</a></p>
          <p>See Samples <br></br><a target='_blank' href = "https://drive.google.com/file/d/1Zo5WwaFkjYIHx_WSEyfD6rska8R0GNTU/view?usp=sharing" className="text-blue-600 text-2xl">Here.</a></p>
          </div>
        <p className='mb-2 my-auto'>Or Use:</p>
        <div className="flex items-center justify-center flex-row gap-x-[5%] text-xl w-full mb-4 my-auto">
        <a target='_blank' href = "https://www.figma.com/community/file/1057731080039016074/IIT-Guwahati-Resume%2FCV-Template" className="px-10 py-2 border-2 border-solid text-base"><button>Figma Link</button></a>
        <a target='_blank' href = "https://docs.google.com/document/d/1ffP9pQemUrzJsxuOW_eHWSvQttqvhJQtzt6knNniUaM/edit?usp=sharing" className="px-10 py-2 border-2 border-solid text-base"><button>Doc Link</button></a>
        <a href = "https://www.overleaf.com/latex/templates/iit-guwahati-resume/fvqtppmzhvxn" target='_blank' className="px-10 py-2 border-2 border-solid text-base"><button>Overleaf Link</button></a>
        </div>
    </div>
    <div className='pl-16 mt-10'>
      <p className='font-bold'>Guidelines</p>
      <ul className='list-disc pl-6 text-[0.9rem]'>
        <li>The size limit is 5 MB.</li>
        <li>The CV should follow IITG template.</li>
        <li>Any other guideline to be written here.</li>
      </ul>
    </div>
    </div>
  )
}

export default CvBuilder