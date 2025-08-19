import { validationResult } from "express-validator";
import { generateAccessToken } from "../utils/generateToken.js";
import { registerUser, loginUser } from "../services/authService.js";

export async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, password } = req.body;
    const user = await registerUser({ name, email, password });
    const token = generateAccessToken(user.id, process.env.JWT_SECRET);
    res.status(201).json({
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    if (err.status) {
      res.status(err.status);
    }
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    const user = await loginUser({ email, password });
    const token = generateAccessToken(user.id, process.env.JWT_SECRET);
    res.json({
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    if (err.status) {
      res.status(err.status);
    }
    next(err);
  }
}

export async function me(req, res) {
  res.json({ user: req.user });
}

