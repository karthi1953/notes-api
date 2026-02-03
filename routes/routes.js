const express = require("express");
const crypto = require("crypto");
const createNoteLimiter = require("../services/rateLimiter");

const router = express.Router();

let notes = [];

/* Helpers */
const cleanString = (str) => str.trim().replace(/\s+/g, " ");
const isEmptyString = (str) => !str || cleanString(str) === "";

/* CREATE NOTE */
router.post("/", createNoteLimiter, (req, res) => {
  let { title, content } = req.body;

  if (isEmptyString(title) || isEmptyString(content)) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  title = cleanString(title);
  content = cleanString(content);

  const note = {
    id: crypto.randomUUID(),
    title,
    content,
    created_at: new Date(),
    updated_at: new Date()
  };

  notes.push(note);
  res.status(201).json(note);
});

/* GET ALL NOTES */
router.get("/", (req, res) => {
  const sortedNotes = [...notes].sort(
    (a, b) => b.updated_at - a.updated_at
  );
  res.json(sortedNotes);
});

/* UPDATE NOTE */
router.put("/:id", (req, res) => {
  const note = notes.find(n => n.id === req.params.id);
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  let changed = false;

  if (req.body.title !== undefined) {
    const newTitle = cleanString(req.body.title);
    if (newTitle && newTitle !== note.title) {
      note.title = newTitle;
      changed = true;
    }
  }

  if (req.body.content !== undefined) {
    const newContent = cleanString(req.body.content);
    if (newContent && newContent !== note.content) {
      note.content = newContent;
      changed = true;
    }
  }

  if (!changed) {
    return res.status(200).json({ message: "No changes detected" });
  }

  note.updated_at = new Date();
  res.json(note);
});

/* SEARCH NOTES */
router.get("/search", (req, res) => {
  const q = req.query.q;

  if (isEmptyString(q)) {
    return res.status(400).json({ message: "Search query cannot be empty" });
  }

  const query = cleanString(q).toLowerCase();

  const results = notes.filter(note =>
    note.title.toLowerCase().includes(query) ||
    note.content.toLowerCase().includes(query)
  );

  res.json(results);
});

module.exports = router;
