import { Router } from "express"; 
import * as orderController from "../../controllers/order/order.controller";
import { validate } from "../../validation/validate";
import * as orderValidation from "../../validation/order/order.validation";
import  auth  from "../../middleware/auth";
import { UserType } from "../../config/appContants";

const router = Router();

router.post("/create",auth([UserType.ADMIN,UserType.PRECUREMENT_MANAGER]),validate(orderValidation.createChecklistSchema),orderController.createOrder)
router.post("/submit",auth([UserType.ADMIN,UserType.INSPECTION_MANAGER]),validate(orderValidation.createChecklistSchema),orderController.createOrder)


export default router