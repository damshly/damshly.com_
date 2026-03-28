import { Router } from "express";
import { updateAccount,getAccount } from "../controllers/accounts.controller";
import { checkJwt } from "../middleware/Authentication/user";
import { validateprofileData } from "../middleware/validation/user";
import {upload} from "../middleware/upload/profilePicture"
const router = Router();

router.get("/",checkJwt,getAccount)
router.put("/",checkJwt,validateprofileData,updateAccount)
router.put("/profilepecture",checkJwt,upload.single("profile_picture"),updateAccount)
export default router;
