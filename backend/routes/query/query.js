import express from "express";
import { getQueries, postQuery } from "../../controllers/queryController.js";
import fetchAndAddUser from "../../middlewares/fetchAndAddUser.js";
import { adminAuth, companyAuth } from "../../middlewares/Authenticated.js";

const router = express.Router();

router
  .route("/")
  .all(companyAuth)
  .all(fetchAndAddUser)
  .get(getQueries)
  .post(postQuery);

export default router;
