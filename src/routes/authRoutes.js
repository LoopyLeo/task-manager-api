import express from "express";
import { register, login } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// register route
router.post("/register", register);
router.post("/login", login);
router.get("/profile", protect, (req, res) => {
    res.json({ msg: "Welcome user", user: req.user });
});

export default router;