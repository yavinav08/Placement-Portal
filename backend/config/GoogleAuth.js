import dotenv from "dotenv";
import jwt from "jsonwebtoken";

import passportGoogle from "passport-google-oauth20";
import Student from "../models/student.js";
import { jwtConfig } from "./jwtStrategy.js";
import { BASE_URL, OAUTH_CALLBACK_BASEURL } from "./index.js";
const GoogleStrategy = passportGoogle.Strategy;
import { APIError } from "../errorHandler/Errors.js";
import AdminData from "../models/admin.js";
import * as Sentry from "@sentry/node";
import { logger } from "../errorHandler/Logger.js";

export function passportGoogleConfig(passport) {
  passport.use(
    new GoogleStrategy(
      {
        callbackURL: `${OAUTH_CALLBACK_BASEURL}${BASE_URL}/auth/google/redirect`,
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        scope: ["profile", "email"],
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
