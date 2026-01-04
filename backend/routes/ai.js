const express = require('express');
const router = express.Router();

// Simple in-memory rate limiter (per IP)
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_WINDOW = 30;
const stores = new Map();

function rateLimit(req, res, next) {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = stores.get(ip) || { count: 0, windowStart: now };

  if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    entry.count = 0;
    entry.windowStart = now;
  }

  entry.count++;
  stores.set(ip, entry);

  if (entry.count > MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({ error: 'Rate limit exceeded' });
  }

  next();
}

router.post('/chat', rateLimit, async (req, res) => {
  try {
    const { message, messages } = req.body || {};
    if (!message && !messages) {
      return res.status(400).json({ error: 'Missing message in request body' });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'AI backend not configured (OPENAI_API_KEY missing)' });
    }

    // Build messages array for OpenAI
    const chatMessages = Array.isArray(messages)
      ? messages
      : [{ role: 'user', content: String(message).slice(0, 2000) }];

    // Call OpenAI Chat Completions API using fetch (Node 18+ has global fetch)
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: chatMessages,
        max_tokens: 512,
        temperature: 0.7,
      }),
    });

    if (!resp.ok) {
      const errorText = await resp.text();
      console.error('AI provider error:', resp.status, errorText);
      return res.status(502).json({ error: 'AI provider error', details: errorText });
    }

    const data = await resp.json();
    const aiText = data?.choices?.[0]?.message?.content || '';

    res.json({ success: true, reply: aiText });
  } catch (err) {
    console.error('AI chat error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;