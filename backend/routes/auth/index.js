import express from "express";
import googleRouter from "./google.js";
import outlookRouter from "./outlook.js";
import { companyLogin } from "../../config/CompanyAuth.js";
import { logout, getUserProfile } from "../../controllers/authController.js";

const router = express.Router();

router.use("/failure", (req, res) => {
  res.status(403).send({
    data: [],
    msg: "Auth failure!",
    status: "error",
  });
});
router.get("/profile", getUserProfile);
router.use("/google", googleRouter);
router.use("/outlook", outlookRouter);
router.route("/logout").get(logout);
router.post("/company/login", companyLogin);

export default router;
