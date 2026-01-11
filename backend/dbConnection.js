import mongoose from "mongoose";
import { DATABASE_URL } from "./config/index.js";
import { logger } from "./errorHandler/Logger.js";

const getDB = async () => {
  const connectionParams = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    autoIndex: true,
  };

  let mongooseDb;
  try {
    mongooseDb = await mongoose.connect(DATABASE_URL, connectionParams);
    logger.info("Connected to Database !!");
  } catch (err) {
    logger.error("Error connecting to db", err);
  }

  return mongooseDb;
};

export default getDB;
