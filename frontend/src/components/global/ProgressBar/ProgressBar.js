// import React,{useState} from "react"
// import PropTypes from 'prop-types';
// import "./ProgressBar.css";

// function ProgressBar(props){
//     const{current,label} = props;
//     return(
//         <div className="stepper-wrapper">
//             <div className="stepper-item completed">
//                 <div className="step-counter"></div>
//                 <div className="step-name">{
//                    (current==1)? label:''
//                 }</div>
//             </div>
//             <div className="stepper-item completed">
//                 <div className="step-counter"></div>
//                 <div className="step-name">{
//                    (current==2)? label:''
//                 }</div>
//             </div>
//             <div className="stepper-item active">
//                 <div className="step-counter"></div>
//                 <div className="step-name">{
//                    (current==3)? label:''
//                 }</div>
//             </div>
//         </div>
//     )
// }
// ProgressBar.propTypes={
//     length: PropTypes.number,
//     current: PropTypes.number,
//     label: PropTypes.string,
// }
// ProgressBar.defaultProps = {
//     length: 3,
//     current: 1,
//     label: '',
// }
// export default ProgressBar