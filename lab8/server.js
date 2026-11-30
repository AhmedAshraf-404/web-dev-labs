// CSE343 Web Development - Lab 8: Servers & Node.js
// Mini-Twitter REST API implemented with Express.
// Data is stored in plain JavaScript arrays (in memory), as the lab requires.

const express = require("express");
const path = require("path");

const app = express();
app.use(express.json()); // parse JSON request bodies into req.body
app.use(express.static(path.join(__dirname, "public"))); // serve the frontend

// ----- In-memory storage -----
const posts = [];
const comments = [];
let nextPostId = 1;
let nextCommentId = 1;

// Helper: find a post by the :id path parameter
function findPost(req) {
  const id = Number(req.params.id);
  return posts.find((p) => p.id === id);
}

// GET /posts -> list all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// POST /posts -> create a post. Body: {"title": "...", "content": "..."}
app.post("/posts", (req, res) => {
  const { title, content } = req.body || {};
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }
  const post = {
    id: nextPostId++,
    title,
    content,
    createdAt: new Date().toISOString(),
  };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  res.status(201).json(post);
});

// GET /posts/:id -> get one post
app.get("/posts/:id", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// PUT /posts/:id -> update a post. Body: {"title": "...", "content": "..."}
app.put("/posts/:id", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  const { title, content } = req.body || {};
  if (title === undefined && content === undefined) {
    return res.status(400).json({ error: "Send title and/or content" });
  }
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  post.updatedAt = new Date().toISOString();
  console.log(`Updated post ${JSON.stringify(post)}`);
  res.json(post);
});

// DELETE /posts/:id -> delete a post and its comments
app.delete("/posts/:id", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  posts.splice(posts.indexOf(post), 1);
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === post.id) comments.splice(i, 1);
  }
  console.log(`Deleted post ${post.id}`);
  res.status(204).end();
});

// GET /posts/:id/comments -> list the comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments.filter((c) => c.postId === post.id));
});

// POST /posts/:id/comments -> add a comment. Body: {"content": "..."}
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  const { content } = req.body || {};
  if (!content) return res.status(400).json({ error: "content is required" });
  const comment = {
    id: nextCommentId++,
    postId: post.id,
    content,
    createdAt: new Date().toISOString(),
  };
  console.log(`Adding comment ${JSON.stringify(comment)}`);
  comments.push(comment);
  res.status(201).json(comment);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
