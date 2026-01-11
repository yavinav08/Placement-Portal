import errResponder from "./errorMiddleWares.js";
import * as Sentry from "@sentry/node";
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch((err) => {
      return errResponder(err, req, res, next);
    });
  };
};

export default catchAsync;
