import { Router } from "express"; 
import * as roleController from "../../controllers/role/role.controller";
import { auth } from "../../middleware/auth";
import { UserRole } from "../../config/constants";
const router =Router();


router.get("/list",auth([UserRole.CA]),roleController.list)


export default router