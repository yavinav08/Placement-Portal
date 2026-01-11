const head =
  "<!DOCTYPE html> <html lang='en' xmlns='http://www.w3.org/1999/xhtml' xmlns:o='urn:schemas-microsoft-com:office:office'> <head> <meta charset='UTF-8'> <meta name='viewport' content='width=device-width,initial-scale=1'> <meta name='x-apple-disable-message-reformatting'> <title></title> <!--[if mso]> <noscript> <xml> <o:OfficeDocumentSettings> <o:PixelsPerInch>96</o:PixelsPerInch> </o:OfficeDocumentSettings> </xml> </noscript> <![endif]--> <style> </style> </head>";
const bodyHeader =
  "<body style='margin:0;padding:0;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;background:#ffffff;'> <tr> <td align='center' style='padding:0;'> <table role='presentation' style='width:602px;border-collapse:collapse;border:1px solid #cccccc;border-spacing:0;text-align:left;'> <tr> <td align='center' style='padding:15px 0 15px 0;background:#29279D;'> <h2 style='color: #FFFFFF; font-size: 30px; padding: 0 5%; font-weight: 400;'>Centre of Career Development, IIT Guwahati</h2> </td> </tr>";
const bodyFooter =
  "<tr> <td style='padding:30px;background:#29279D;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;font-size:9px;font-family:Arial,sans-serif;'> <tr> <td style='padding:0;width:50%;' align='left'> <p style='margin:0;font-size:14px;line-height:16px;font-family:Arial,sans-serif;color:#ffffff;'>Center for Career Development<br/> </p> </td> </tr> </table> </td> </tr> </table> </td> </tr> </table> </body></html>";
// const bodyFooter = ``;
const ccdWebsite = "https://www.iitg.ac.in/ccd/";
const ccdLinkedIn = "https://www.linkedin.com/in/ccdiitg/";
const ccdFooter = `<hr>
Visit us at <a href=${ccdWebsite}>CCD portal</a><br/>
<a href=${ccdLinkedIn}>LinkedIn</a> |  <a href=${process.env.FRONTEND_URL}> Career Portal</a><br/>
Centre for Career Development</br>
IIT Guwahati </br>
<hr>`;

export const getHtmlForCompanyRegistration = (
  userName,
  password,
  portalLink
) => {
  const bodyMain = `<tr> 
  <td style='padding:36px 30px 42px 30px;'>
   <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> 
   <tr> 
   <td style='padding:0 0 36px 0;'> 
   <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'>
   Dear Recruitment Team, <br/><br/>
   Greetings from Team CCD! <br/> <br/>
   Thank you for registering for our on-campus recruitment drive.<br/> 
   Please login to the portal using your credentials. Your login credentials are: <br/><br/> 
   <b>Username:</b> ${userName} <br/> 
   <b>Portal Link:</b> <a href=${portalLink}>${portalLink}</a> <br/> <br/>
   Please fill the <b> Job Application Form</b> (JAF) after logging-in to the portal.<br/> <br/> 
   Kindly note that the filled-in Job Profile(s) can be <b>edited only as long as</b> it is <b>not</b> approved by Team CCD! <br/> <br/> 
   Also find below the CCD, IITG website link:<br/> <a href= ${ccdWebsite}">http://iitg.ac.in/ccd</a><br/> <br/>
   
   Kindly reach out to us in case of any issue or query.<br/><br/> 
   Thanks and Regards,<br/> 
   Team CCD<br/></p> 
   <br/><br/>
   ${ccdFooter}
   </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

const getHTMLTable = (jobDetails) => {
  let eligible_programmes = jobDetails.eligible_programmes;
  let table_body = "";
  let style = "'padding:0px 15px 0px 15px;border:1px solid black;margin:0px;'";
  table_body += `<table><tr><th style=${style}>Programme    </th><th style=${style} >Discipline   </th><th style=${style}>Major CPI  </th><th style=${style}>Minor CPI  </th></tr>`;

  eligible_programmes.forEach((eligible_programme) => {
    const programme = eligible_programme.programme;
    const major = eligible_programme.major;
    const minor = eligible_programme.minor;
    if (!programme) return;
    table_body += `<tr><td style=${style}>${programme.programme}</td><td style=${style}>${programme.discipline} </td>`;
    if (major && major.allowed)
      table_body += `<td style=${style}>${major.cpi_cutoff}</td>`;
    else table_body += `<td style=${style}>Not Allowed</td>`;
    if (minor && minor.allowed)
      table_body += `<td style=${style}>${minor.cpi_cutoff}</td>`;
    else table_body += `<td style=${style}>Not Allowed</td>`;
    table_body += `</tr>`;
  });
  table_body += `</table>`;
  return table_body;
};

export const getHtmlForJAFCreation = (jobDetails) => {
  let companyName = jobDetails.company.company_name;
  let jobDesignation = jobDetails.job_designation;
  const table_body = getHTMLTable(jobDetails);
  let jobDescription = "";
  if (jobDetails.job_description) jobDescription = jobDetails.job_description;
  else jobDescription = "PFA ";

  const bodyMain = `
  <tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:30px 30px 36px 30px;'> <p style='margin:0 0 12px 0;line-height:24px;'> 
   Dear Students,<br/> <br/> Greetings from Team CCD! <br/> <br/> <b>${companyName}</b> is visiting our campus for the <b>${jobDesignation}</b> profile.<br/><br/> 
   Following are the job details:<br/>
   <b>Job Designation:</b> ${jobDesignation}<br/> 
   <b>Job Description:</b> ${jobDescription}

  <br/> Students who qualify <b> at least one </b> of the following criteria are eligible:
   ${table_body}
   <br/> For further details, please visit the <a href=${process.env.FRONTEND_URL} style="text-decoration:none;" >career portal</a>.<br/><br/> 
  
   Regards,<br/> 
   Team CCD<br/></p> 

   <br/><br/>
   ${ccdFooter}
   </td> 
   </tr> 
   </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHtmlForAnnouncements = (description, subject) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hi, <br/><br/> Please find the description of the announcement below. For more details, please visit placement portal <br/><br/> ${description} <br/><br/> Thanks, and Regards,<br/> Centre of Career Development<br/> IIT Guwahati </p>  <br/><br/>
   ${ccdFooter}</td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHtmlForQueries = (description, subject) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hi,  <br/><br/> ${description} <br/><br/> Thanks, and Regards,<br/>   IIT Guwahati </p> </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHtmlForCompanyRegistrationPC = (companyName) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hi,  <br/><br/> This is to inform that <b>${companyName}</b> has registered to the Placement Portal for this year’s recruitment drive. <br/><br/> Thanks, and Regards,  <br/> IIT Guwahati </p> </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHTMLForJAFUpdate = (description) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hi,  <br/><br/> This is to inform you that <b>${description.company.company_name}</b> has made a few changes to its <b>${description.job_designation}</b> profile. Kindly visit the <a href=${process.env.FRONTEND_URL} style="text-decoration:none;" >portal</a> to view changes. <br/><br/> Thanks, and Regards,<br/>  IIT Guwahati </p> </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHTMLForJAFComplete = (description) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hi,  <br/><br/> This is to inform you that <b>${description.company.company_name}</b> has completed jaf for <b>${description.job_designation}</b> profile. Kindly visit the <a href=${process.env.FRONTEND_URL} style="text-decoration:none;" >portal</a> to view changes. <br/><br/> Thanks, and Regards,<br/>  IIT Guwahati </p> </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHTMLForPasswordChange = (company, frontendUrl) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hello ${company.company_name},  <br/><br/> Password reset requested for
  account associated with ${company.email}.<br>
  No changes have been made to your account yet.
  <br> You can reset your password by clicking the link below: <br> <br> 
  ${frontendUrl}/${company.email}/${company.token}
  <br> <br>If you did not request a new password, please let us know immediately by replying to this email. <br><br>  Thanks, and Regards,<br/> Centre of Career Development<br/> IIT Guwahati </p>  <br/><br/>
   ${ccdFooter} </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};

export const getHTMLForJAFCreationPlacement = (description) => {
  const bodyMain = `<tr> <td style='padding:36px 30px 42px 30px;'> <table role='presentation' style='width:100%;border-collapse:collapse;border:0;border-spacing:0;'> <tr> <td style='padding:0 0 36px 0;color:#363B40;'> <p style='margin:0 0 12px 0;font-size:16px;line-height:24px;font-family:Arial,sans-serif;'> Hi,  <br/><br/> This is to inform you that <b>${description.company.company_name}</b> has created a new JAF titled <b>${description.job_designation}</b>. Kindly visit the <a href=${process.env.FRONTEND_URL} style="text-decoration:none;" >portal</a> for more information. <br/><br/> Thanks, and Regards, <br/> IIT Guwahati </p> </td> </tr> </table> </td> </tr>`;
  const body = bodyHeader + bodyMain + bodyFooter;
  return head + body;
};
