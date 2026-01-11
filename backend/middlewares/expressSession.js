import session from "express-session";
import getStore from "connect-mongodb-session";

const MongoDBStore = getStore(session);
const IS_COSMOS = false;

export const sessionStore = new MongoDBStore({
  uri: process.env.SESSIONS_DB,
  collection: "sessions",
  ...(IS_COSMOS
    ? {
        expiresKey: "_ts",
        expiresAfterSeconds: 1000 * 60 * 60 * 24,
      }
    : {
        expires: 1000 * 60 * 60 * 24,
      }),
});

export const expressSession = session({
  secret: process.env.SESSION_SECRET,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24,
  },
  store: sessionStore,
  resave: true,
  saveUninitialized: true,
});
