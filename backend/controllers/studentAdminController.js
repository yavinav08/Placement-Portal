import Student from "../models/student.js";
import Jobs from "../models/job.js";
import catchAsync from "../errorHandler/catchAsync.js";
import Programme from "../models/programme.js";
import XLSX from "xlsx";
import fs from "fs";
import { deflate } from "../utility/convertToOneObject.js";
import csv from "csvtojson";
import AdminData from "../models/admin.js";
import { logger } from "../errorHandler/Logger.js";
import { sendEmailWithHtml } from "../controllers/emailController.js";

const getAllStudents = catchAsync(async (req, res, next) => {
  
  const studentDetails = await Student.find()
    .select(
      "_id name email roll_number cv major minor cv_verified registration_complete"
    )
    .populate("major minor");

  return res.status(200).json({
    data: studentDetails,
    status: "success",
    message: "All students fetched successfully",
  });
});

const getProfile = catchAsync(async (req, res, next) => {
  const stud = await Student.findById(req.params.id)
    .populate("major")
    .populate("minor");

  if (!stud) {
    return res.status(404).json({
      success: false,
      error: "Student details not found!",
    });
  }
  res.status(200).json({
    success: true,
    data: stud,
  });
});

const updateProfile = catchAsync(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({
      success: false,
      error: "Student details not found!",
    });
  }
  const studentDetails = await Student.findByIdAndUpdate(
    student._id,
    req.body,
    {
      new: true,
    }
  );

  return res.status(200).json({
    success: true,
    data: studentDetails,
  });
});

const updateDeadline = catchAsync(async (req, res, next) => {
  if (req.body.resume_deadline) {
    const myResumeDate = new Date(req.body.resume_deadline);
    myResumeDate.setUTCHours(23, 59, 59, 999);
    req.body.resume_deadline = myResumeDate;
  }

  if (req.body.preference_list_deadline) {
    const myDate = new Date(req.body.preference_list_deadline);
    myDate.setUTCHours(23, 59, 59, 999);
    req.body.preference_list_deadline = myDate;
  }

  let adminData = await AdminData.findOne();
  if (!adminData) {
    adminData = await AdminData.create({
      deadline: req.body,
    });
  } else {
    adminData.deadline = {
      ...adminData.deadline.toObject(),
      ...req.body,
    };

    await adminData.save();
  }

  return res.status(200).json({
    success: true,
    data: adminData.deadline,
    msg: "Deadline Updated",
  });
});

function capitalizeFirstLetter(str) {
  str = str.toLowerCase();
  // converting first letter to uppercase
  const capitalized = str.charAt(0).toUpperCase() + str.slice(1);

  return capitalized;
}

const transforMStudent = async (row) => {
  try {
    const fieldMap = {
      "RollNo": "roll_number",
      "Name": "name",
      "Category": "rank_category",
      "Gender": "gender",
      "Email": "email",
      "Alternate Email": "alt_email",
      "Phone Number": "mobile_campus",
      "Alternate Phone Number": "mobile_campus_alt",
      "Mobile Home": "mobile_home",
      "Active Backlogs": "backlogs",
      "SPI I": "semester_wise_spi.spi_1",
      "SPI II": "semester_wise_spi.spi_2",
      "SPI III": "semester_wise_spi.spi_3",
      "SPI IV": "semester_wise_spi.spi_4",
      "SPI V": "semester_wise_spi.spi_5",
      "SPI VI": "semester_wise_spi.spi_6",
      "SPI VII": "semester_wise_spi.spi_7",
      "SPI VIII": "semester_wise_spi.spi_8",
      "SPI IX": "semester_wise_spi.spi_9",
      "SPI X": "semester_wise_spi.spi_10",
      "SPI XI": "semester_wise_spi.spi_11",
      "SPI XII": "semester_wise_spi.spi_12",
      "Minor CPI": "minor_cpi",
      "Major CPI" : "major_cpi",
      "Status" : "status",
      "10th Examination Medium" : "schooling.x_exam_medium",
     "12th Examination Medium" : "schooling.xii_exam_medium",
	"Class 10 Percentage(out of 100) OR CGPA(out of 10)" : "schooling.x_percentage",
	"Class 12 Percentage(out of 100) OR CGPA(out of 10)" : "schooling.xii_percentage",
	"10th Examination Board" : "schooling.x_board",
	"12th Examination Board" : "schooling.xii_exam_board",
	"10th Examination Passing Year" : "schooling.x_pass_year",
	"12th Examination Passing Year" : "schooling.xii_pass_year",
	"Gap":"schooling.gap",
	"Hostel" : "hostel",
	"Nationality" : "nationality",
	"CV1":"cv.tech",
	"CV3":"cv.core",
	"CV2":"cv.non_tech",
	"Drive Link":"cv.drive_Link",
	"Portfolio" : "cv.portfolio_Link",
	"DOB":"dob",
	"Linkedin":"linkedin_url",
	"Examination Category Rank":"jee_ma_gate_rank",
	"Entrance Examination":"entrance_examination"
    };

    const student = {};
    for (let property of Object.keys(fieldMap)) {
      let value = row[property];
      if (value && value != "") {
        if (property === "Gender") {
          value = capitalizeFirstLetter(value);
        }
        student[fieldMap[property]] = value.trim();
      }
    }

    let major;
    if(row["Programme"] && row["Discipline"]){
      major = await Programme.findOne({
        programme: { $regex: new RegExp(row["Programme"].trim(), "i") },
        discipline: { $regex: new RegExp(row["Discipline"].trim(), "i") },
      });
    }
  
    if (major && !major.department && row["Department"]) {
      major.department = row["Department"].trim();
      major.save();
    }

    if(row["Fee Remaining"]){
      student["fee_remaining"] = parseInt(row["Fee Remaining"]);
      if(student["fee_remaining"] === 0){
        student["fee_paid"] = true;
      }
    }
    

    if(row["CV Verification"] && row["CV Verification"].toLowerCase() == "true"){
      student["cv_verified"] = true;
    }
    if(row["CV Verification"] && row["CV Verification"].toLowerCase() == "false"){
      student["cv_verified"] = false;
    }

    if (!major && row["Programme"] && row["Discipline"] && row["Department"]) {
      major = await Programme.create({
        programme: row["Programme"].trim(),
        discipline: row["Discipline"].trim(),
        department: row["Department"].trim(),
        major: true,
      });
    } else if(major) {
      if (!major.major) {
        major.major = true;
        major.save();
      }
    }

    if(major) student["major"] = major._id;
    if(student["roll_number"]) student["year_of_admission"] = parseInt(
      "20" + String(student["roll_number"]).substring(0, 2)
    );

    let minor;
    if (row["Minor"] && row["Programme"]) {
      minor = await Programme.findOne({
        programme: { $regex: new RegExp(row["Programme"].trim(), "i") },
        discipline: { $regex: new RegExp(row["Minor"].trim(), "i") },
      });
      if (!minor) {
        minor = await Programme.create({
          programme: row["Programme"].trim(),
          discipline: row["Minor"].trim(),
          minor: true,
        });
      } else {
        if (!minor.minor) {
          minor.minor = true;
          minor.save();
        }
      }
      student["minor"] = minor._id;
      student["year_of_minor_admission"] = student["year_of_admission"] + 1;
    }

    if(row["CPI XII"] || row["CPI X"] || row["CPI VIII"] || row["CPI VI"] || row["CPI II"] || row["CPI IV"]){
      student["major_cpi"] = row["CPI XII"] || row["CPI X"] || row["CPI VIII"] || row["CPI VI"] ||
        row["CPI IV"] || row["CPI II"];
    }

    return student;
  } catch (err) {
    logger.debug("Student row data ", row);
    logger.error("Error Adding student", err);
    return null;
  }
};

const uploadStudentData = catchAsync(async (req, res) => {
  csv()
    .fromFile(req.file.path)
    .then(async (jsonObj) => {
      let students = [];
      for (let row of jsonObj) {
        students.push(await transforMStudent(row));
      }
      students = students.filter((el) => el !== null);
      let studentEmails = students.map((el) => el.email);
      let studentsDb = await Student.find({ email: { $in: studentEmails } });
      studentsDb = studentsDb.map((el) => el.email);
      // console.log(students)
      const studentsInDb = students.filter((el) =>
        studentsDb.includes(el.email)
      );
      //Updating already present emails
      for(let i=0;i<studentsInDb.length;i++){
        await Student.findOneAndUpdate(
          {
            email: studentsInDb[i].email,
          },
          studentsInDb[i]
        );
      }
      // studentsInDb.map((stud) => {
      //   // console.log(stud);
      //   Student.findOneAndUpdate(
      //     {
      //       email: stud.email,
      //     },
      //     stud
      //   );
      // });

      students = students.filter((el) => !studentsDb.includes(el.email));

      //inserting students
      await Student.insertMany(students);
      return res.status(200).json({
        data: {
          uploaded: students,
          updated: studentsDb,
        },
        msg: "Uploading student data!!",
        status: "success",
      });
    })
    .catch((err) => {
      res.status(400).json({
        data: {
          error: err.message,
          stack: err.stack,
        },
        msg: "Student Data upload failed",
        status: "error",
      });
    });
});

const uploadShortList = catchAsync(async (req, res) => {
  csv()
    .fromFile(req.file.path)
    .then(async (jsonObj) => {
      let students = [];
      for (let row of jsonObj) {
        students.push(row);
      }
      students = students.filter((el) => el !== null);
      let studentEmails = students.map((el) => el.email);
      let studentsDb = await Student.find({ email: { $in: studentEmails } });
      studentsDb = studentsDb.map((el) => el.email);
      const studentsInDb = students.filter((el) =>
        studentsDb.includes(el.email)
      );
      //Finding the job required for ID
      let job = await Jobs.findById(req.params.jobId).populate("company");
      if(!job)
      {
        return res.status(400).json({
          msg: "Wrong Job Id",
          status: "Failure",
        });
      }
      //Updating Shortlist
      let emailList = "";
      await Promise.all(studentsInDb.map(async(stud) => {
        let student = await Student.findOne(stud);      
        emailList = emailList+stud.email + ",";
        let query = {email : stud.email, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "shortlist"
        }});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "shortlist"
        }});
      }));
      
      // if(emailList.length>0)
      // {
      //   emailList = emailList.slice(0,emailList.length-1);
      //   await sendEmailWithHtml(
      //      emailList,
      //      "You have been shortlisted for "+job.job_designation+" "+job.company.company_name+". Please check your dashboard for further details.",
      //      "Shortlisted for "+job.job_designation+" "+job.company.company_name
      //   );
      // }
      return res.status(200).json({
        data: {
          uploadedEmail: studentsDb,
        },
        msg: "Uploading shortlist data!!",
        status: "success",
      });
    })
    .catch((err) => {
      res.status(400).json({
        data: {
          error: err.message,
          stack: err.stack,
        },
        msg: "Short List upload failed",
        status: "error",
      });
    });
});

const uploadWaitList = catchAsync(async (req, res) => {
  csv()
    .fromFile(req.file.path)
    .then(async (jsonObj) => {
      let students = [];
      for (let row of jsonObj) {
        students.push(row);
      }
      students = students.filter((el) => el !== null);
      let studentEmails = students.map((el) => el.email);
      let studentsDb = await Student.find({ email: { $in: studentEmails } });
      studentsDb = studentsDb.map((el) => el.email);
      const studentsInDb = students.filter((el) =>
        studentsDb.includes(el.email)
      );
      //Finding the job required for ID
      let job = await Jobs.findById(req.params.jobId);

      if(!job)
      {
        return res.status(400).json({
          msg: "Wrong Job Id",
          status: "Failure",
        });
      }
      //Updating Waitlist
      let emailList = "";
      await Promise.all(studentsInDb.map(async(stud) => {
        let student = await Student.findOne(stud);
        emailList = emailList+stud.email + ",";
        let query = {email : stud.email, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "waitlist"
        }});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "waitlist"
        }});
      }));
      // if(emailList.length>0)
      // {
      //   emailList = emailList.slice(0,emailList.length-1);
      //   await sendEmailWithHtml(
      //      emailList,
      //      "You have been Waitlisted for "+job.job_designation+" "+job.company.company_name+". Please check your dashboard for further details.",
      //      "Waitlisted for "+job.job_designation+" "+job.company.company_name
      //   );
      // }
      return res.status(200).json({
        data: {
          uploadedEmail: studentsDb,
        },
        msg: "Uploading Waitlist data!!",
        status: "success",
      });
    })
    .catch((err) => {
      res.status(400).json({
        data: {
          error: err.message,
          stack: err.stack,
        },
        msg: "Waitlist upload failed",
        status: "error",
      });
    });
});

const uploadResult = catchAsync(async (req, res) => {
  csv()
    .fromFile(req.file.path)
    .then(async (jsonObj) => {
      let students = [];
      for (let row of jsonObj) {
        students.push(row);
      }
      students = students.filter((el) => el !== null);
      let studentEmails = students.map((el) => el.email);
      let studentsDb = await Student.find({ email: { $in: studentEmails } });
      studentsDb = studentsDb.map((el) => el.email);
      const studentsInDb = students.filter((el) =>
        studentsDb.includes(el.email)
      );
      //Finding the job required for ID
      let job = await Jobs.findById(req.params.jobId);

      if(!job)
      {
        return res.status(400).json({
          msg: "Wrong Job Id",
          status: "error",
        });
      }
      
      //Checking if all student are unplaced
      let unplacedStudent = true;
      await Promise.all(studentsInDb.map(async(stud) => {
        let studid = await Student.findOne(stud);
        if(studid.status==="Placed_Student")
        {
          unplacedStudent = false;
        }
      }));

      if(!unplacedStudent)
      {
        return res.status(400).json({
          msg: "Already Placed students",
          status: "error",
        });
      }

      //Updating Student Databse
      studentsInDb.map(async(stud) => {
        let student = await Student.findOne(stud);
        let query = {email : stud.email, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "selected"
        },status :"Placed_Student",job_placed : job._id});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "selected"
        }});

      });

      return res.status(200).json({
        data: {
          uploadedEmail: studentsDb,
        },
        msg: "Uploading shortlist data!!",
        status: "success",
      });
    })
    .catch((err) => {
      res.status(400).json({
        data: {
          error: err.message,
          stack: err.stack,
        },
        msg: "Short List upload failed",
        status: "error",
      });
    });
});

const dropDownJobResults = catchAsync( async (req, res) => {
  let none = req.body.none || [];
  let waitlist = req.body.waitlist || [];
  let shortlist = req.body.shortlist || [];
  let selected = req.body.selected || [];
  let job = await Jobs.findById(req.params.jobId);
  let unplacedStudent = true;
  await Promise.all(none.map(async(stud) => {
    let studid = await Student.findOne({email: stud});
    if(!(studid.status==="Sitting_Placement") && !studid.job_placed.equals(job._id))
    {
        unplacedStudent = false;
    }
  }));
  await Promise.all(waitlist.map(async(stud) => {
    let studid = await Student.findOne({email: stud});
    if(!(studid.status==="Sitting_Placement") && !studid.job_placed.equals(job._id))
    {
        unplacedStudent = false;
    }
  }));
  
  await Promise.all(shortlist.map(async(stud) => {
    let studid = await Student.findOne({email: stud});
    if(!(studid.status==="Sitting_Placement") && !studid.job_placed.equals(job._id))
    {
        unplacedStudent = false;
    }
  }));

  await Promise.all(selected.map(async(stud) => {
    let studid = await Student.findOne({email: stud});
    if(!(studid.status==="Sitting_Placement") && !studid.job_placed.equals(job._id))
    {
        unplacedStudent = false;
    }
  }));

  if(!unplacedStudent)
      {
        return res.status(400).json({
          msg: "Already Placed students in other job",
          status: "error",
        });
      }
  await Promise.all(none.map(async(stud) => {
        let student = await Student.findOne({email: stud});
        let query = {email : stud, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "none"
        },status :"Sitting_Placement"});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "none"
        }});
      }));
      await Promise.all(waitlist.map(async(stud) => {
        let student = await Student.findOne({email: stud});
        let query = {email : stud, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "waitlist"
        },status :"Sitting_Placement"});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "waitlist"
        }});
      }));
      await Promise.all(shortlist.map(async(stud) => {
        let student = await Student.findOne({email: stud});
        let query = {email : stud, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "shortlist"
        },status :"Sitting_Placement"});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "shortlist"
        }});
      }));

      await Promise.all(selected.map(async(stud) => {
        let student = await Student.findOne({email: stud});
        let query = {email : stud, "jobs_applied.job":job._id };
        await Student.findOneAndUpdate(query,{
          $set: {
            'jobs_applied.$.status': "selected"
        },status :"Sitting_Placement",job_placed : job._id});
        let query2 = {_id : job._id, "cvs.student":student._id };
        await Jobs.findOneAndUpdate(query2,{
          $set: {
            'cvs.$.status': "selected"
        }});
      }));

      return res.status(200).json({
        data: {
          updatedToNone: none ,
          updatedToShortlist : shortlist,
          updatedToWaitlist: waitlist,
          updatedToSelected: selected,
        },
        msg: "Updated successfully!!",
        status: "success",
      });
})

const convertToOneObject = (data) => {
  if (data === null || data === undefined) return [];
  const converted_obj = [];
  for (var i = 0; i < data.length; i++) {
    converted_obj.push(deflate(data[i]));
  }
  return converted_obj;
};

const downLoadStudDetails = catchAsync(async (req, res, next) => {
  let data = req.body.data || [];
  var wb = XLSX.utils.book_new();
  var details = await Student.find({})
    .populate("major")
    .populate("minor")
    .lean();

  const sendCv = data.includes("cv");

  details = details.map((student) => {
    const detail = deflate(student);
    const returnObj = {};

    for (let [k, v] of Object.entries(detail)) {
      if (data.includes(k) || (sendCv && k.includes("cv"))) {
        returnObj[k] = v;
      }
    }
    return returnObj;
  });
  var temp = JSON.stringify(convertToOneObject(details));
  temp = JSON.parse(temp);
  var ws = XLSX.utils.json_to_sheet(temp);
  var down = `./uploads/downloadData/student_data_${Date.now()}.xlsx`;
  fs.open(down, "w", function (err, file) {
    if (err) throw err;
  });
  XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");
  XLSX.writeFile(wb, down);
  res.download(down,function (err) {
    fs.unlink(down, function (err) {
      if (err) throw err;
      // console.log('File deleted!');
    });
  });
});

const fixDisabilityStatus = catchAsync(async (req, res) => {
  const studentDetails = await Student.find();
  const requiredFields = [
    "roll_number",
    "email",
    "alt_email",
    "mobile_campus",
    "gender",
    "hostel",
    "room_number",
    "flat_no",
    "city",
    "state",
    "pincode",
    "schooling",
    "entrance_examination",
    "rank_category",
  ];

  const schoolingFields = [
    "x_percentage",
    "x_pass_year",
    "x_board",
    "x_exam_medium",
    "xii_percentage",
    "xii_pass_year",
    "xii_exam_board",
    "xii_exam_medium",
  ];

  studentDetails.forEach(async (stud) => {
    let detailsFilled = true;
    requiredFields.forEach((ele) => {
      if (!stud[ele]) {
        detailsFilled = false;
      }
    });

    schoolingFields.forEach((ele) => {
      if (!(stud.schooling && stud.schooling[ele])) {
        detailsFilled = false;
      }
    });

    if (detailsFilled && !stud.registration_complete) {
      logger.info("Registation Incomplete ", stud);
      if (!stud.disability) {
        logger.info("Fixing");
        await Student.findByIdAndUpdate(stud._id, {
          disability: "No",
          registration_complete: true,
        });
      } else {
        logger.info("Updating registration,disability already done");
        await Student.findByIdAndUpdate(stud._id, {
          registration_complete: true,
        });
      }
    }
  });

  return res.status(200).json({
    success: true,
    data: {},
    msg: "All student details checked and disability status updated successfully!",
  });
});

const fill_empty_pref_list = catchAsync(async (req, res, next) => {
  var studentDetails = await Student.find({});
  if (studentDetails) {
    var stud_names = [];
    studentDetails.forEach(async (doc) => {
      if (
        Object.keys(doc["preference_list"]).length !=
        Object.keys(doc["jobs_applied"]).length
      ) {
        const jobIds = doc.jobs_applied.map((jab) => jab.job);
        stud_names.push(doc["name"]);
        await Student.findByIdAndUpdate(doc._id, {
          preference_list: jobIds,
        });
      }
    });
  }
  return res.status(200).json({
    data: stud_names,
    status: "success",
    message: "prefrence list filled",
  });
});

const getSelectedStudentsData = catchAsync(async (req, res, next) => {

  var details = await Student.find({ status: 'Placed_Student' }).populate({
    path: 'major',
    select: 'programme discipline -_id'
  }).populate({
    path : 'job_placed',
    select : 'job_designation spot_slot company salary place_of_posting data_of_joining -_id',
    populate : [
      {
        path : 'company',
        select : 'company_name industry_sec -_id',
      },
      {
        path : 'spot_slot',
        select : 'name -_id'
      }
    ],
  })
  .select('roll_number name gender major_cpi major job_placed email mobile_campus category -_id').lean();

  details = details.map((value) => {
    if(value?.job_placed && value?.job_placed?.salary && value?.job_placed?.salary?.details){
      value?.job_placed?.salary?.details.forEach((ele) => {
        if(ele?.programme === value.major.programme){
          value['stipend'] = ele?.monthly;
        }
      });
    }
    delete value?.job_placed?.salary;
    return value;
  });

  if(req.method == 'GET'){
    return res.status(200).json({
      data: details,
      status: "success",
      message: "All students data fetched successfully",
    });
  }
  var wb = XLSX.utils.book_new();
  var temp = JSON.stringify(convertToOneObject(details));
  temp = JSON.parse(temp);
  var ws = XLSX.utils.json_to_sheet(temp);
  var down = `./uploads/downloadData/selected_students_data_${Date.now()}.xlsx`;
  fs.open(down, "w", function (err, file) {
    if (err) throw err;
  }
  );
  XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");
  XLSX.writeFile(wb, down);
  res.download(down, ()=>{
    fs.unlink(down, function (err) {
      if (err) throw err;
    });
  });

});

const getStudentsDataUnselected = catchAsync(async (req, res, next) => {


  var details = await Student.find({ status: 'Sitting_Placement' }).populate({
    path: 'major',
    select: 'programme discipline -_id'
  }).select('roll_number name gender major_cpi major email mobile_campus category -_id').lean();


  if(req.method == 'GET'){
    return res.status(200).json({
      data: details,
      status: "success",
      message: "All students data fetched successfully",
    });
  }
  var wb = XLSX.utils.book_new();
  var temp = JSON.stringify(convertToOneObject(details));
  temp = JSON.parse(temp);
  var ws = XLSX.utils.json_to_sheet(temp);
  var down = `./uploads/downloadData/unselected_students_data_${Date.now()}.xlsx`;
  fs.open(down, "w", function (err, file) {
    if (err) throw err;
  }
  );
  XLSX.utils.book_append_sheet(wb, ws, "Sheet 1");
  XLSX.writeFile(wb, down);
  res.download(down, ()=>{
    fs.unlink(down, function (err) {
      if (err) throw err;
    });
  });

});

const incrementProfileCount = catchAsync(async (req, res, next) => {
  const studentDetails = await Student.find();

  studentDetails.forEach((ele) => {
    ele.max_profiles = 200;
    ele.save();
  });

  return res.status(200).json({
    status: "success",
    data: {},
    msg: "Profiles incremented successfully!",
  });
});


const downloadPreferenceLists = catchAsync(async (req, res, next) => {
  const studentDetails = await Student.find()
    .select("preference_list name roll_number email -_id")
    .populate({
      path: "preference_list",
      select: "company job_designation",
      populate: {
        path: "company",
        select: "company_name -_id"
      }
    }
    )
    .lean();
  let wb = XLSX.utils.book_new();

  let details = studentDetails;
  for (let i = 0; i < details.length; i++) {
    for (let j = 0; j < details[i].preference_list.length; j++) {
      let fieldName = `preference_${j+1}`;
      let cellName = details[i].preference_list[j].company.company_name +" "+ details[i].preference_list[j].job_designation;
      details[i][fieldName] = JSON.stringify(cellName);
    }
    delete details[i]['preference_list'];
  }
  
  let temp = JSON.stringify(details);
  temp = JSON.parse(temp);
  let ws = XLSX.utils.json_to_sheet(temp);

  const filepath = `./uploads/downloadData/preference_list_data_${Date.now()}.xlsx`;
  XLSX.utils.book_append_sheet(wb, ws, "Sheet_1");
  XLSX.writeFile(wb, filepath);
  res.download(filepath);

})

export {
  getProfile,
  updateProfile,
  getAllStudents,
  updateDeadline,
  uploadStudentData,
  downLoadStudDetails,
  fixDisabilityStatus,
  fill_empty_pref_list,
  incrementProfileCount,
  uploadShortList,
  uploadResult,
  dropDownJobResults,
  uploadWaitList,
  downloadPreferenceLists,
  getSelectedStudentsData,
  getStudentsDataUnselected
};
