AI Chat Integration

This project includes a simple AI assistant integrated into the backend and frontend.

Backend
- Route: POST /api/ai/chat
- Expects JSON: { message: string } or { messages: [{role, content}, ...] }
- Requires environment variable: OPENAI_API_KEY (your OpenAI API key)
- Rate limiting: in-memory (default 30 requests per IP per hour)

Notes
- The backend calls OpenAI's Chat Completions API (model: gpt-3.5-turbo).
- Do NOT store your API key in client-side code. Add it to your server environment (e.g., in backend/.env):

  OPENAI_API_KEY=sk-...

- This is a basic MVP. For production consider:
  - Persistent rate limiting (Redis)
  - Authentication & per-user quotas
  - Input sanitization and content moderation
  - Streaming responses for better UX

Frontend
- Component: src/components/AIChat.jsx (floating chat widget)
- Styles: src/components/AIChat.css

If you'd like, I can add CI checks and integration tests for the AI endpoints next.