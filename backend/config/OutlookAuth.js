import dotenv from "dotenv";
import Student from "../models/student.js";
import passportMicrosoft from "passport-microsoft";
import { jwtConfig } from "./jwtStrategy.js";
import { BASE_URL, OAUTH_CALLBACK_BASEURL } from "./index.js";
import { APIError } from "../errorHandler/Errors.js";
import AdminData from "../models/admin.js";
const MicrosoftStrategy = passportMicrosoft.Strategy;
import * as Sentry from "@sentry/node";
import { logger } from "../errorHandler/Logger.js";
import Jobs from "../models/job.js";

export function passportMicrosoftConfig(passport) {
  passport.use(
    new MicrosoftStrategy(
      {
        callbackURL: `${OAUTH_CALLBACK_BASEURL}${BASE_URL}/auth/outlook/redirect`,
        clientID: process.env.OUTLOOK_CLIENT_ID,
        clientSecret: process.env.OUTLOOK_CLIENT_SECRET,
        scope: ["openid", "profile", "email", "offline_access"],
        authorizationURL: process.env.OUTLOOK_AUTH_URL + "authorize",
        tokenURL: process.env.OUTLOOK_AUTH_URL + "token",
      },
      function (accessToken, refreshToken, profile, done) {
        // asynchronous verification, for effect...
        process.nextTick(async () => {
          try {
            const email = profile.emails[0].value;
            let user = (await AdminData.findOne())?.coordinators?.find(
              (el) => el.email === email
            );
            if (!user) {
              user = await Student.findOne({ email: email });
              if (user) {
                if(user.status === "Placed_Student"){
                  var msg = "Congratulations!! 🎉 🥳\nYou have secured a job.\nPlease contact CCD if you feel the data is incorrect"
                  if(user.job_placed != null){
                    let jobDetails = await Jobs.findOne({_id : user.job_placed}).populate({path : "company", select : "company_name"}).exec();
                    msg = `Congratulations!! 🎉 🥳\n  On securing an job at ${jobDetails.company.company_name} as ${jobDetails.job_designation}.\n Please contact CCD if you feel the data is incorrect`
                    // console.log(msg)
                  }
                  throw new APIError(
                    "Redirect",
                    400,
                    process.env.AUTH_REDIRECT +
                      `auth/error?message=${msg}`,
                    true
                  );
                }else if(user.status === "Blocked"){
                  throw new APIError(
                    "Redirect",
                    400,
                    process.env.AUTH_REDIRECT +
                      "auth/error?message=You have been blocked by CCD. Please contact CCD for further details.",
                    true
                  );
                }
                user.role = "student";
              }
            } else {
              user.role = "coordinator";
            }

            if (!user) {
              throw new APIError(
                "Redirect",
                400,
                process.env.AUTH_REDIRECT +
                  "auth/error?message=Your webmail is not eligible for upcoming placement season.Please contact placement@iitg.ac.in or wait for offical mail from CCD.",
                true
              );
              return done("Placement data missing");
            }
            return done(null, user);
          } catch (err) {
            let error = err;

            if (error.name !== "Redirect") {
              error = new APIError(
                "Redirect",
                400,
                process.env.AUTH_REDIRECT +
                  "auth/error?message=Something went wrong. Please try again later or contact placement@iitg.ac.in",
                true
              );
            }
            // Sentry.captureException(error);
            logger.error("Error in google auth", error);
            return done(error);
          }
        });
      }
    )
  );
}
