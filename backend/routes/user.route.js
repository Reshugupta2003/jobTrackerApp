import { Router } from "express";
import { 
    registerUser, 
    loginUser, 
    logoutUser
}
from "../controllers/user.controller.js";
import { verifyJWT } from "../middleware/verifyJWT.js";

const router = Router();

router.route("/register").post(registerUser);  // Express calls: registerUser(req, res)
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJWT, logoutUser);

export default router;