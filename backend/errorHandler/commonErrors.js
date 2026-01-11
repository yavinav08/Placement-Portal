import { APIError, HttpStatusCode } from "./Errors.js";

export const handleCastErrorDB = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new APIError(
    "Mongoose Cast Error",
    HttpStatusCode.BAD_REQUEST,
    message
  );
};

export const handleDuplicateFieldsDB = (err) => {
  const value = err.errmsg.match(/(["'])(?:(?=(\\?))\2.)*?\1/)[0];
  const message = `Duplicate field value: ${value}. Please use another value!`;
  return new APIError(
    "Duplicate Error",
    HttpStatusCode.BAD_REQUEST,
    message,
    true
  );
};

export const handleValidationErrorDB = (err) => {
  const errors = Object.values(err.errors).map((el) => el.message);

  const message = `Invalid input data. ${errors.join(". ")}`;
  return new APIError(
    "Validation Error",
    HttpStatusCode.BAD_REQUEST,
    message,
    true
  );
};
