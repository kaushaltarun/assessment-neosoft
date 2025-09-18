import { Router } from "express";
import authUserRoutes from "../routes/user/auth.routes";
import authAdminRoutes from "../routes/admin/auth.routes";
import adminUserRoutes from "../routes/admin/user.routes";
import orderRoutes from "../routes/order/order.routes"

const router = Router();

const defaultRouter = [
  {
    path: "/user/auth",
    route: authUserRoutes,
  },
  {
    path:"/admin/auth",
    route:authAdminRoutes
  },
  {
     path:"/admin/user",
    route:adminUserRoutes
  },
  {
     path:"/app/order",
     route:orderRoutes
  }
];

defaultRouter.forEach((routes) => {
  router.use(routes.path, routes.route);
});

export default router;
