import express from "express";
import fs from "fs";
import path from "path";
import Post from "../models/Post.js";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();
const populate = (query) => query.populate("author", "name username avatar").populate("comments.user", "name username avatar");

router.get("/", protect, async (req, res, next) => {
  try {
    const ids = [req.user._id, ...req.user.following];
    const posts = await populate(Post.find({ author: { $in: ids } })).sort({ createdAt: -1 }).limit(100);
    res.json({ posts });
  } catch (e) { next(e); }
});

router.get("/user/:userId", protect, async (req, res, next) => {
  try {
    const posts = await populate(Post.find({ author: req.params.userId })).sort({ createdAt: -1 });
    res.json({ posts });
  } catch (e) { next(e); }
});

router.post("/", protect, upload.single("image"), async (req, res, next) => {
  try {
    const post = await Post.create({
      author: req.user._id,
      caption: (req.body.caption || "").trim().slice(0, 2000),
      image: req.file ? `/uploads/${req.file.filename}` : ""
    });
    const result = await populate(Post.findById(post._id));
    res.status(201).json({ post: result });
  } catch (e) { next(e); }
});

router.put("/:id", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    if (String(post.author) !== String(req.user._id)) return res.status(403).json({ message: "You can edit only your own posts." });
    post.caption = (req.body.caption || "").trim().slice(0, 2000);
    await post.save();
    res.json({ post: await populate(Post.findById(post._id)) });
  } catch (e) { next(e); }
});

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    if (String(post.author) !== String(req.user._id)) return res.status(403).json({ message: "You can delete only your own posts." });
    if (post.image) {
      const imagePath = path.resolve("uploads", path.basename(post.image));
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }
    await post.deleteOne();
    res.json({ message: "Post deleted." });
  } catch (e) { next(e); }
});

router.post("/:id/like", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    const liked = post.likes.some(id => String(id) === String(req.user._id));
    if (liked) post.likes.pull(req.user._id); else post.likes.addToSet(req.user._id);
    await post.save();
    res.json({ likes: post.likes, liked: !liked });
  } catch (e) { next(e); }
});

router.post("/:id/comments", protect, async (req, res, next) => {
  try {
    const text = (req.body.text || "").trim();
    if (!text) return res.status(400).json({ message: "Comment cannot be empty." });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    post.comments.push({ user: req.user._id, text: text.slice(0, 500) });
    await post.save();
    res.json({ post: await populate(Post.findById(post._id)) });
  } catch (e) { next(e); }
});

router.delete("/:postId/comments/:commentId", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: "Post not found." });
    const comment = post.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found." });
    if (String(comment.user) !== String(req.user._id)) return res.status(403).json({ message: "You can delete only your own comments." });
    comment.deleteOne();
    await post.save();
    res.json({ post: await populate(Post.findById(post._id)) });
  } catch (e) { next(e); }
});

export default router;
