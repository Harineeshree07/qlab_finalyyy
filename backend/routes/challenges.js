const express = require("express");
const router = express.Router();
const challenges = require("../data/challenges");

// GET all challenges
router.get("/", (req, res) => {
  res.json(challenges);
});

// GET single challenge by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

  const challenge = challenges.find(c => c.id === id);
  if (!challenge) {
    return res.status(404).json({ error: "Challenge not found" });
  }

  res.json(challenge);
});

// Create a new challenge (requires auth)
const { requireAuth } = require('./auth');

router.post("/", requireAuth, (req, res) => {
  const { title, cat, description, tags } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  const nextId = challenges.reduce((max, c) => Math.max(max, c.id), 0) + 1;
  const newChallenge = {
    id: nextId,
    title: title.trim(),
    postedBy: req.user?.email || "Community",
    description: description || "",
    cat: cat || "General",
    tags: Array.isArray(tags) ? tags : [],
    status: "Open",
    contributors: [],
    votes: 0,
    solutions: [],
    comments: [],
    timestamp: new Date().toISOString()
  };

  challenges.push(newChallenge);
  res.status(201).json(newChallenge);
});

// Vote on a challenge (increment votes)
router.patch('/:id/vote', (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

  const challenge = challenges.find(c => c.id === id);
  if (!challenge) return res.status(404).json({ error: 'Challenge not found' });

  challenge.votes = (challenge.votes || 0) + 1;
  res.json({ success: true, votes: challenge.votes });
});

// Add a solution
router.post('/:id/solutions', (req, res) => {
  const id = parseInt(req.params.id);
  const { author, text } = req.body;
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });
  if (!text || !text.trim()) return res.status(400).json({ error: 'Solution text required' });

  const challenge = challenges.find(c => c.id === id);
  if (!challenge) return res.status(404).json({ error: 'Challenge not found' });

  const solution = {
    id: Date.now(),
    author: author || 'Anonymous',
    text: text.trim(),
    timestamp: new Date().toISOString()
  };

  challenge.solutions = challenge.solutions || [];
  challenge.solutions.push(solution);
  res.status(201).json(solution);
});

// Add a comment
router.post('/:id/comments', (req, res) => {
  const id = parseInt(req.params.id);
  const { text } = req.body;
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });
  if (!text || !text.trim()) return res.status(400).json({ error: 'Comment text required' });

  const challenge = challenges.find(c => c.id === id);
  if (!challenge) return res.status(404).json({ error: 'Challenge not found' });

  const comment = {
    id: Date.now(),
    text: text.trim(),
    timestamp: new Date().toISOString()
  };

  challenge.comments = challenge.comments || [];
  challenge.comments.push(comment);
  res.status(201).json(comment);
});

module.exports = router;
