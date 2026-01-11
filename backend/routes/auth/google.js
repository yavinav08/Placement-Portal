import express from "express";
import passport from "passport";
import { passportGoogleConfig } from "../../config/GoogleAuth.js";
import {
  getProvider,
  successFunction,
} from "../../controllers/authController.js";
import { validUser } from "../../middlewares/Authenticated.js";

passportGoogleConfig(passport);
const router = express.Router();

router
  .route("/")
  .all(
    passport.authenticate("google", {
      scope: ["profile", "email"],
      session: false,
    })
  )
  .get(getProvider);

router
  .route("/redirect")
  .all(
    passport.authenticate("google", {
      failureRedirect: "/auth/failure",
      session: false,
    })
  ) // failure redirect
  .all(validUser)
  .get(successFunction); // success redirect

export default router;
