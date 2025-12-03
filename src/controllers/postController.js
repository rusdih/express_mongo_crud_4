const Post = require("../models/Post");

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post tidak ditemukan" });

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { title, body, is_published } = req.body;

    const post = await Post.create({
      title,
      body,
      author: req.user._id,
      is_published: is_published ?? true,
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: "Server error <br>" + err });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { title, body, is_published } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post tidak ditemukan" });

    //hanya user yg memiliki dan admin yg bisa akses
    if (!post.author.equals(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    post.title = title ?? post.title;
    post.body = body ?? post.body;
    if (typeof is_published !== "undefined") post.is_published = is_published;

    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post tidak ditemukan" });

    await post.deleteOne();

    res.json({ message: "Post dihapus" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
