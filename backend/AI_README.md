AI Chat Backend

This backend exposes a simple AI chat endpoint:

- POST /api/ai/chat
  - Body: { message: '...', messages: [{role, content}, ...] }
  - Requires environment: OPENAI_API_KEY
  - Rate-limited (in-memory): default 30 reqs/hour per IP

Development
- Add `OPENAI_API_KEY` to `backend/.env` when testing with the real provider.

Notes
- The implementation uses Node's fetch to call the OpenAI Chat Completions API (gpt-3.5-turbo) and returns { success: true, reply }.
- For production, replace the in-memory rate limiter with a persistent one (Redis) and add authentication.