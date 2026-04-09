import { Router } from "express";
// import { getUser} from "../controllers/users.controller";
import { checkJwt } from "../middleware/Authentication/user";
import { validateprofileData } from "../middleware/validation/user";
import {upload} from "../middleware/upload/profilePicture"
const router = Router();

// router.get("/",checkJwt,getAccount)
// router.put("/",checkJwt,validateprofileData,updateAccount)
// router.put("/profilepecture",checkJwt,upload.single("profile_picture"),updateAccount)
// router.get("/followers", getUser);
// router.get("/following", getUser);
// router.get("/discover", getUser);
// router.get("/search", getUser);
// router.post("/follow", getUser);
// router.post("/unfollow", getUser);
//

export default router;
