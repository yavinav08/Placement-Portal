import catchAsync from "../errorHandler/catchAsync.js";
import { getHtmlForQueries } from "../utility/emailHtml.js";
import { sendEmailWithHtml } from "./emailController.js";
import Company from "../models/company.js";

const getQueries = catchAsync(async (req, res, next) => {
  const data = req.user.queries;
  return res.status(200).json({
    status: "success",
    msg: "queries fetched successfully",
    data: data || [],
  });
});

const postQuery = catchAsync(async (req, res, next) => {
  const query = req.body;
  req.user.queries.push(query);
  await req.user.save();
  //query.query;
  const emailBody = `

  ${req.user.email} has the following query:<br><br>
  ${query.query}
  <br>
  
  `;
  let subjectMatter = req.user.company_name
    ? req.user.company_name
    : req.user.name;

  const emailSubject = ` ${subjectMatter}'s Query: ${query.subject}`;
  const emailContent = getHtmlForQueries(emailBody, emailSubject);

  sendEmailWithHtml(process.env.PLACEMENT_EMAIL, emailContent, emailSubject);
  return res.status(201).json({
    status: "success",
    msg: "query created successfully",
    data: req.body,
  });
});

export { getQueries, postQuery };
