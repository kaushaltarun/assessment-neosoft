import { Router } from "express"; 
import * as authUserController from "../../controllers/user/auth.controller";
import { validate } from "../../validation/validate";
import * as authValidation from "../../validation/user/auth.validation";
import  auth  from "../../middleware/auth";

const router =Router();

router.post("/login",validate(authValidation.login),authUserController.login),
router.post("/logout",auth(),authUserController.logout)
// router.post("/create",auth(),validate(authValidation.createUser),authUserController.createUser)
// router.get("/me",auth(),validate(authValidation.createUser),authUserController.userProfile)
// router.get("/list",auth(),validate(authValidation.userlisting),authUserController.getAllUsers)




export default router