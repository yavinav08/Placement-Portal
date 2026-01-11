import express from "express";
import passport from "passport";
import {
  getProvider,
  successFunction,
} from "../../controllers/authController.js";
import { passportMicrosoftConfig } from "../../config/OutlookAuth.js";
import { validUser } from "../../middlewares/Authenticated.js";

passportMicrosoftConfig(passport);
const router = express.Router();

router
  .route("/")
  .all(
    passport.authenticate("microsoft", { scope: ["user.read"], session: false })
  )
  .get(getProvider);

router
  .route("/redirect")
  .all(
    passport.authenticate("microsoft", {
      failureRedirect: "/auth/failure",
      session: false,
    })
  ) // failure redirect
  .all(validUser)
  .get(successFunction); // success redirect

export default router;
