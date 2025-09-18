import { Router } from "express"; 
import * as authUserController from "../../controllers/admin/user.controller";
import { validate } from "../../validation/validate";
import * as authUserValidation from "../../validation/admin/user.validation";
import  auth  from "../../middleware/auth";
import { UserType } from "../../config/appContants";

const router = Router();


router.post("/create",auth(UserType.ADMIN),validate(authUserValidation.createUser),authUserController.createUser)


export default router