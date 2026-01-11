import React from 'react'
import InnerHtml from '../global/InnerHtml'
import NA from '../global/NA'

function AdditionalDetails({job}) {
  const data = []
  for(let requirement of job?.additional||[]){
    data.push({
      name:"Title",
      value:requirement.title || <NA/>
    })

    data.push({
      name:"Description",
      value:requirement.description?<InnerHtml html={requirement.description}/>:<NA/>,
   })
  }

  if(data.length===0){
     data.push({
      name:"Title",
      value:<NA/>
    })

    data.push({
      name:"Description",
      value:<NA/>,
   })
  }
  return (
    <div className="flex flex-wrap p-3 mt-2">
            {data.map((item, index) =>
                <div className={"py-4 min-w-[200px] "+ (item.width?item.width:" w-2/5 overflow-auto")}>
                    <div className={"text-sm font-normal leading-5 text-[#353B47] " + item.nameClassName}>{item.name}</div>
                    <div className={"text-sm font-normal leading-5 text-[#1E2532] " + item.valueClassname}>{item.value}</div>
                </div>
            )}
        </div>
  )
}

export default AdditionalDetails