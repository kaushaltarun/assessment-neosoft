import { Router } from "express";
import authUserRoutes from "../routes/user/auth.routes";
import rolesRoutes from "../routes/roles/role.routes";

const router = Router();

const defaultRouter = [
  {
    path: "/user/auth",
    route: authUserRoutes,
  },
  {
    path: "/roles/info",
    route: rolesRoutes,
  },
];

defaultRouter.forEach((routes) => {
  router.use(routes.path, routes.route);
});

export default router;
