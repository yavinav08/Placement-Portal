import Student from "../models/student.js";
import Company from "../models/company.js";
import AdminData from "../models/admin.js";
import Jobs from "../models/job.js";
import CustomDeadline from "../models/custom_deadline.js";

import { checkGreaterThanEqualToday } from "../utility/checkDateGreater.js";
import exp from "constants";

export const getAllDeadlines = async (req, res) => {
    let data =[];
    let jobs = await Jobs.find({status:"Approved"}).populate("company");
    jobs.map((job)=>{
        if(job.application_deadline)
        {
            data.push({
                title:job.company.company_name+" - "+job.job_designation+" Application Deadline",
                start:job.application_deadline,
                end:job.application_deadline,
                type:"application",
                description:""
            })
        }
        if(job.testDate)
        {
            data.push({
                title:job.company.company_name+" - "+job.job_designation+" Test Date",
                start:job.testDate,
                end:job.testDate,
                type:"test",
                description:job.description
            })
        }
        if(job.interview_deadline)
                {
                    data.push({
                        title:job.company.company_name+" - "+job.job_designation+" Interview",
                        start:job.interview_deadline,
                        end:job.interview_deadline,
                        type:"test",
                        description:job.interview_instructions
                    })
                }
    });
    let custom_deadlines = await CustomDeadline.find();
    let final= data.concat(custom_deadlines);
    res.status(200).json(final);
}

export const getAllDeadlinesForStudent = async (req, res) => {
    const deadlines = (await AdminData.findOne())?.deadline;
    if (
          checkGreaterThanEqualToday(deadlines.resume_deadline) 
      ) {
        return res.status(403).json({
          status: "error",
          data: {
            curtime: new Date().getTime(),
            resume_deadline: deadlines.resume_deadline.getTime(),
            accept_resume: deadlines.accept_resume,
          },
          msg: "Please wait! Applications are not open yet.",
        });
      }
    let data =[];
    let jobs = await Jobs.find({status:"Approved"}).populate("company");
    jobs.map((job)=>{
        if(job.application_deadline)
        {
            data.push({
                title:job.company.company_name+" - "+job.job_designation+" Application Deadline",
                start:job.application_deadline,
                end:job.application_deadline,
                type:"application",
                description:""
            })
        }
    });
    let stud = Student.findById(req.user._id).populate("jobs_applied","shortListedCompanies");
    if(stud.jobs_applied){
        stud.jobs_applied.map((job)=>{
            if(job.testDate)
            {
                data.push({
                    title:job.company.company_name+" - "+job.job_designation+" Test Date",
                    start:job.testDate,
                    end:job.testDate,
                    type:"test",
                    description:job.description
                })
            }
        })
    }
    if(stud.shortListedCompanies)
    {
        if(stud.shortListedCompanies){
            stud.shortListedCompanies.map((job)=>{
                if(job.interview_deadline)
                {
                    data.push({
                        title:job.company.company_name+" - "+job.job_designation+" Interview",
                        start:job.interview_deadline,
                        end:job.interview_deadline,
                        type:"test",
                        description:job.interview_instructions
                    })
                }
            })
        }
    }

    let custom_deadlines = await CustomDeadline.find();
    let final= data.concat(custom_deadlines);
    res.status(200).json(final);
}

export const addCustomDeadline = async (req, res) => {
    const {title, start, end,type,description} = req.body;
    const newCustomDeadline = new CustomDeadline({title, start, end,type,description});
    await newCustomDeadline.save();
    res.status(200).json(newCustomDeadline);
};

export const deleteCustomDeadline = async (req, res) => {
    const {_id} = req.body;
    await CustomDeadline.findByIdAndDelete(_id);
    res.status(200).json({message: "Custom Deadline deleted successfully."});
};

export const updateCustomDeadline = async (req, res) => {
    const {id} = req.params;
    const {title, start, end,type,description} = req.body;
    const updatedCustomDeadline = {title, start, end,type,description, _id: id};
    await CustomDeadline.findByIdAndUpdate(id, updatedCustomDeadline, {new: true});
    res.status(200).json(updatedCustomDeadline);
};
