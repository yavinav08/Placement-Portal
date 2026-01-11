import {
  handleCastErrorDB,
  handleDuplicateFieldsDB,
  handleValidationErrorDB,
} from "./commonErrors.js";
import errorHandler from "./ErrorhHandler.js";
import { logger } from "./Logger.js";
import * as Sentry from "@sentry/node";

const sendErrorProd = (err, res) => {
  logger.error("Error data", err);
  res.status(err.httpCode || 500).json({
    status: "error",
    msg: err.message,
    data: {
      errorStack: err.stack,
      error: err,
    },
  });
};

const errorResponder = (err, req, res, next) => {
  errorHandler.handleError(err);
  err.httpCode = err.statusCode || err.httpCode || 500;
  err.status = err.status || "error";

  let error = {
    ...err,
    message: err.description || err.message || "Server Error",
  };

  if (err.httpCode === 500) {
    error["message"] = "Server Error";
  }

  try {
    if (error.name === "CastError") error = handleCastErrorDB(error);
    else if (error.code === 11000) error = handleDuplicateFieldsDB(error);
    else if (error.name === "ValidationError" || err._message)
      error = handleValidationErrorDB(error);
    else if (error.name === "Redirect") {
      return res.redirect(error.message);
    } else {
      // Sentry.captureException(err);
      logger.error("Error Handling Fallback error", err);
    }
  } catch (e) {
    // Sentry.captureException(e);
    logger.error("Error in error responsder : ", e);
  }
  sendErrorProd(error, res);
};

export default errorResponder;
