import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

function makeToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}
function publicUser(user) {
  return {
    _id: user._id, name: user.name, username: user.username, email: user.email,
    bio: user.bio, avatar: user.avatar, followers: user.followers,
    following: user.following, createdAt: user.createdAt
  };
}

router.post("/register", async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    if (!name || !username || !email || !password) return res.status(400).json({ message: "Please fill in every required field." });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters." });
    const cleanUsername = username.trim().toLowerCase().replace(/^@/, "");
    if (!/^[a-z0-9_]{3,24}$/.test(cleanUsername)) return res.status(400).json({ message: "Username must be 3–24 characters using letters, numbers or underscores." });

    const exists = await User.findOne({ $or: [{ email: email.toLowerCase().trim() }, { username: cleanUsername }] });
    if (exists) return res.status(409).json({ message: "Email or username is already registered." });

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), username: cleanUsername, email: email.toLowerCase().trim(), password: hashed });
    res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { next(error); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ message: "Email or password is incorrect." });
    res.json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { next(error); }
});

router.get("/me", protect, async (req, res) => res.json({ user: publicUser(req.user) }));

export default router;
