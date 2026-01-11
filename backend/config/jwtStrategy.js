import { Strategy as JwtStrategy } from "passport-jwt";
const cookieExtractor = function (req) {
  var token = null;
  if (req && req.signedCookies) {
    token = req.signedCookies["jwt"];
  }

  return token;
};

export const jwtConfig = {
  jwt: {
    secretOrKey: process.env.JWT_SECRET || "SetStrongSecretInDotEnv",
    jwtFromRequest: cookieExtractor,
    options: {
      // audience: "https://example.io",
      expiresIn: "12h", // 1d
      //issuer: "example.io",
    },
    cookie: {
      httpOnly: true,
      sameSite: true,
      signed: true,
      secure: false,
    },
  },
};

export function passportJWTConfig(passport) {
  passport.use(
    new JwtStrategy(jwtConfig.jwt, function (jwt_payload, done) {
      return done(null, jwt_payload.user, {});
    })
  );
}
