import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { APP_PORT, BASE_URL, FD_BASEURL } from "./config/index.js";
import cors from "cors";
import passport from "passport";
import { logger } from "./errorHandler/Logger.js";
import pinoLogger from "./config/logger.js";
import errorResponder from "./errorHandler/errorMiddleWares.js";
import errorHandler from "./errorHandler/ErrorhHandler.js";
import { jwtConfig } from "./config/jwtStrategy.js";
import cookieParser from "cookie-parser";
import getAdminRouter from "./routes/getAdminBro.js";
import getDB from "./dbConnection.js";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import * as Sentry from "@sentry/node";
import * as Tracing from "@sentry/tracing";

import mainRouter from "./routes/mainRouter.js";
import morgan from "morgan";
import { expressSession } from "./middlewares/expressSession.js";
import {ensureFoldersExist} from "./utility/generateFiles.js";  
const app = express();
app.set("trust proxy", true);

// Sentry.init({
//   dsn: "https://3352648f8a084ffc96742fd2941a1072@o1396919.ingest.sentry.io/6721838",
//   integrations: [
//     // enable HTTP calls tracing
//     new Sentry.Integrations.Http({ tracing: true }),
//     // enable Express.js middleware tracing
//     new Tracing.Integrations.Express({ app }),
//   ],

//   // Set tracesSampleRate to 1.0 to capture 100%
//   // of transactions for performance monitoring.
//   // We recommend adjusting this value in production
//   tracesSampleRate: 1.0,
// });

// RequestHandler creates a separate execution context using domains, so that every
// transaction/span/breadcrumb is attached to its own Hub instance
// app.use(Sentry.Handlers.requestHandler());
// // TracingHandler creates a trace for every incoming request
// app.use(Sentry.Handlers.tracingHandler());

const requestLogger = (request, response, next) => {
  logger.info(`${request.method} url: ${request.url}`);
  next();
};

const corsConfig = {
  origin: true,
  credentials: true,
};

//Add request parsers
app.use(cors(corsConfig));
app.options("*", cors(corsConfig));
app.use(cookieParser(jwtConfig.jwt.secretOrKey));
app.use(
  express.json({
    extended: true,
  })
);
app.use(expressSession);

//Loging HTTP requests
app.use(morgan("dev"));


// Set up Passport
app.use(passport.initialize());

/* ===================== ADMIN SETUP ====================== */
const db = await getDB();
app.use(`/${BASE_URL}/NEXOLadmin`, (req, res, next) => {
  // tracking admin bro activities of super user
  pinoLogger.info(`Admin BRO | ${req.method} | ${req.ip} | ${req.url}`);
  next();
});
app.use(`/${BASE_URL}/NEXOLadmin`, getAdminRouter(db));
//Add app routes
app.get(`${FD_BASEURL}`, (req, res) => {
  res.sendFile(__dirname + "/build/index.html");
});
app.use(`${FD_BASEURL}`, express.static(__dirname + "/build/tnp"));
app.use(`${FD_BASEURL}`, express.static(__dirname + "/build"));
app.use("/" + BASE_URL, mainRouter);

//handling error

//Not found
app.all("*", (req, res, next) => {
  logger.debug(`Can't find ${req.originalUrl} on this server!`);
  res.status(404).sendFile(__dirname + "/build/index.html");
});

// The error handler must be before any other error middleware and after all controllers
// app.use(Sentry.Handlers.errorHandler());
app.use(errorResponder);

// get the unhandled rejection and throw it to another fallback handler we already have.
process.on("unhandledRejection", (reason, promise) => {
  throw reason;
});

process.on("uncaughtException", (error) => {
  errorHandler.handleError(error);
  //Sentry.captureException(error);
  if (!errorHandler.isTrustedError(error)) {
    process.exit(1);
  }
});


app.listen(APP_PORT, () => {
  logger.info(`App listening on port ${APP_PORT}`);
  ensureFoldersExist();
  if (process.env.NODE_ENV === "production") {
    console.log = function () {};
  }
});
