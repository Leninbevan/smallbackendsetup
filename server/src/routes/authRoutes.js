import { Router } from "express";
import { body } from "express-validator";
import { authenticate } from "../middleware/authMiddleware.js";
import { login, me, register } from "../controllers/authController.js";

const router = Router();

router.post(
  "/register",
  [
    body("name")
      .isString()
      .trim()
      .isLength({ min: 2 })
      .withMessage("Name is required"),
    body("email")
      .isEmail()
      .normalizeEmail()
      .withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password min length 6"),
  ],
  register
);

router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .normalizeEmail()
      .withMessage("Valid email required"),
    body("password")
      .isString()
      .isLength({ min: 6 })
      .withMessage("Password min length 6"),
  ],
  login
);

router.get("/me", authenticate, me);

export default router;

