import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const safe = (u) => ({ _id: u._id, name: u.name, username: u.username, bio: u.bio, avatar: u.avatar, followers: u.followers, following: u.following });

router.get("/discover", protect, async (req, res, next) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } }).sort({ createdAt: -1 }).limit(50);
    res.json({ users: users.map(safe) });
  } catch (e) { next(e); }
});

router.get("/:username", protect, async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) return res.status(404).json({ message: "User not found." });
    res.json({ user: safe(user) });
  } catch (e) { next(e); }
});

router.put("/me/profile", protect, async (req, res, next) => {
  try {
    const { name, bio, avatar } = req.body;
    req.user.name = (name || req.user.name).trim().slice(0, 60);
    req.user.bio = (bio || "").trim().slice(0, 160);
    req.user.avatar = (avatar || "").trim().slice(0, 500);
    await req.user.save();
    res.json({ user: safe(req.user) });
  } catch (e) { next(e); }
});

router.post("/:id/follow", protect, async (req, res, next) => {
  try {
    if (String(req.user._id) === req.params.id) return res.status(400).json({ message: "You cannot follow yourself." });
    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: "User not found." });
    const already = req.user.following.some(id => String(id) === req.params.id);
    if (already) {
      req.user.following.pull(target._id);
      target.followers.pull(req.user._id);
    } else {
      req.user.following.addToSet(target._id);
      target.followers.addToSet(req.user._id);
    }
    await Promise.all([req.user.save(), target.save()]);
    res.json({ following: !already });
  } catch (e) { next(e); }
});

export default router;
