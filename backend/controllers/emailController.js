import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { logger } from "../errorHandler/Logger.js";

export const transporter = nodemailer.createTransport({
  host: "smtp-mail.outlook.com",
  port: 587,
  secure: false, // upgrade later with STARTTLS
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendEmailWithHtml(
  email,
  htmlBody,
  subject,
  attachements = []
) {
  try {
    var mailOptions = {
      from: process.env.EMAIL_USER, // Sender Email
      to: email, // Email requested by user
      cc:"fc1ccd@iitg.ac.in",
      subject: subject, // Subject Of The Mail
      html: htmlBody,
      attachments: attachements,
      //Custom Mail Message With the link to confirm email address (The link contain the user id and token corresponding)
    };

    transporter.sendMail(mailOptions, function (error, info) {
      // Reciving Conformation Of Sent Mail
      if (error) {
        logger.error("Send mail failed", error);
      } else {
        res.status(200).json({ msg: "Email sent" });
      }
    });
  } catch (err) {
    logger.error("Send mail failed", err);
    return err;
  }
}
