import { Router } from "express"; 
import * as authUserController from "../../controllers/admin/auth.controller";
import { validate } from "../../validation/validate";
import * as authValidation from "../../validation/admin/auth.validation";
import  auth  from "../../middleware/auth";
import { UserType } from "../../config/appContants";

const router = Router();

router.post("/login",validate(authValidation.login),authUserController.login)
router.post("/logout",auth(UserType.ADMIN),authUserController.logout)


export default router