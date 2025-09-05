import express from "express";
import { sellerLogin, checkAuth, sellerLogout } from "../controller/seller.controller.js";
import { authSeller } from "../middlewares/authSeller.js";

const router = express.Router();

router.post("/login", sellerLogin);
router.get("/is-auth", authSeller, checkAuth);
router.post("/logout", authSeller, sellerLogout);

export default router;
