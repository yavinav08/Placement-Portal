import React from "react";
import {ReactComponent as ArrowUp} from '../../../assets/ArrowUp.svg'
import {ReactComponent as ArrowDown} from '../../../assets/ArrowDown.svg'

const AccordionUI = ({ title, children, Id, Index, setIndex }) => {
  const handleSetIndex = (Id) => Index !== Id && setIndex(Id);

  return (
    <>
      <div
        onClick={() => handleSetIndex(Id)}
        className="flex group cursor-pointer w-full h-1 justify-between items-center p-6 mb-2 bg-white  "
      >
        <div className="flex group cursor-pointer">
          <div className="text-sm font-semibold">
            {title}
          </div>
        </div>
        <div className="flex items-center justify-center">
          {Index !== Id ? (
            <ArrowDown/>
          ) : (
            <ArrowUp/>
          )}
        </div>
      </div>

      {Index === Id && (
        <div className="font-semibold text-xs w-full h-auto px-6 py-3 bg-white mb-2 ">
          {children}
        </div>
      )}
    </>
  );
};

export default AccordionUI;