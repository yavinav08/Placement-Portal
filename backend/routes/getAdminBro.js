import * as models from "../models/index.js";
import AdminBro from "admin-bro";
import AdminBroExpress from "admin-bro-expressjs";
import AdminBroMongoose from "admin-bro-mongoose";
import Admin from "../models/admin.js";
import bcrypt from "bcrypt";
import { BASE_URL } from "../config/index.js";
import { sessionStore } from "../middlewares/expressSession.js";
import job from "../models/job.js";
import Student from "../models/student.js";
import logger from "../config/logger.js";

AdminBro.registerAdapter(AdminBroMongoose);
const getAdminRouter = (db, mainRouter) => {
  //Check admin access
  const canModifyUsers = ({ currentAdmin }) => currentAdmin;
  const adminBro = new AdminBro({
    databases: [db],
    branding: {
      companyName: "Career Portal",
      softwareBrothers: false,
      logo: "https://swc.iitg.ac.in/hab/images/svg/swc-logo.svg",
    },
    resources: [
      {
        resource: job,
        options: {
          properties: {
            _id: {
              isTitle: true,
            },
          },
        },
      },
      {
        resource: Student,
        options: {
          properties: {
            // "jobs_applied.job": {
            //   components: {
            //     show: AdminBro.bundle(
            //       "/home/kunal/storage/SWC/Placement_Portal_2022/backend/routes/component.jsx"
            //     ),
            //   },
            // },
            savedAnnouncements: {
              isVisible: false,
            },
            personalAnnouncements: {
              isVisible: false,
            },
          },
        },
      },
      {
        resource: Admin,
        options: {
          properties: {
            "admin.encryptedPassword": {
              isVisible: {
                list: false,
                edit: false,
                filter: false,
                show: true,
              },
            },
            "admin.password": {
              type: "string",
              isVisible: {
                list: false,
                edit: true,
                filter: false,
                show: false,
              },
            },
            deadline: {
              isVisible: {
                list: false,
                edit: true,
                filter: false,
                show: true,
              },
            },
            coordinators: {
              isVisible: {
                list: false,
                edit: true,
                filter: false,
                show: true,
              },
            },
            emails: {
              isVisible: {
                list: false,
                edit: true,
                filter: false,
                show: true,
              },
            },
            "coordinators.savedAnnouncements": {
              isVisible: false,
            },
          },
          actions: {
            new: {
              before: async (request) => {
                if (await Admin.findOne()) {
                  throw new Error("Admin Already Exists");
                }

                if (request.payload["admin.password"]) {
                  request.payload = {
                    ...request.payload,
                    "admin.encryptedPassword": await bcrypt.hash(
                      request.payload["admin.password"],
                      10
                    ),
                    "admin.password": undefined,
                  };
                }
                return request;
              },
              isAccessible: canModifyUsers,
            },
            edit: {
              before: async (request) => {
                if (request.payload["admin.password"]) {
                  request.payload = {
                    ...request.payload,
                    "admin.encryptedPassword": await bcrypt.hash(
                      request.payload["admin.password"],
                      10
                    ),
                    "admin.password": undefined,
                  };
                }
                return request;
              },
              isAccessible: canModifyUsers,
            },
            delete: { isAccessible: canModifyUsers },
          },
        },
      },
    ],
    rootPath: `/${BASE_URL}/NEXOLadmin`,
    loginPath: `/${BASE_URL}/NEXOLadmin/login`,
    logoutPath: `/${BASE_URL}/NEXOLadmin/logout`,
  });

  // Build and use a router which will handle all AdminBro routes
  const router = AdminBroExpress.buildAuthenticatedRouter(
    adminBro,
    {
      authenticate: async (email, password) => {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPass = process.env.ADMIN_PASS;
        if (email === adminEmail && adminPass === password) {
          logger.info(`Authorized Login at Admin BRO |`);
          return { email, role: "admin" };
        }
        const user = await Admin.findOne({ "admin.email": email });

        if (user) {
          const matched = await bcrypt.compare(
            password,
            user.admin?.encryptedPassword
          );
          if (matched) {
            logger.info(`Authorized Login at Admin BRO`);
            return { email, role: "admin" };
          }
        }
        logger.fatal(`Unauthorized login attempt ADMIN BRO | ${email} | ${password} `);
        return false;
      },
      cookiePassword: process.env.JWT_SECRET,
    },
    null,
    {
      secret: process.env.SESSION_SECRET,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24,
      },
      resave: true,
      saveUninitialized: true,
      store: sessionStore,
    }
  );

  return router;
};

export default getAdminRouter;
