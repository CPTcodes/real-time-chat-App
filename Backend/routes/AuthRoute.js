import express from "express";
import SignUpController from "../controller/signUp.js";
import LoginController from "../controller/login.js";
import profile from "../controller/profile.js";
import checkAuth from "../middleware/AuthCheckJWT.js";

const router = express.Router();

// router.get("/", health);
router.post("/signup", SignUpController);
router.post("/login", LoginController);
router.get("/profile", checkAuth, profile);

export default router;
