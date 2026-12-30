import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { aiModels } from './src/data.js';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;
const apiKey = process.env.A2AGENT_API_KEY || '';
const a2AgentBaseUrl = (process.env.A2AGENT_BASE_URL || 'https://api.a2agent.me/v1').replace(/\/$/, '');
const defaultModel = 'MiniMax-M3.1-Flash';
const fallbackModels = ['deepseek-v4.1-flash-1214', 'qwen3.6-flash'];
const allowedModels = new Set(aiModels.map((model) => model.id));

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

// Lightweight in-memory rate limit per IP to protect the AI tutor endpoint.
const rateBuckets = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 25;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    if (rateBuckets.size > 5000) {
      for (const [key, value] of rateBuckets.entries()) {
        if (now > value.resetAt) rateBuckets.delete(key);
      }
    }
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

const systemPrompt = `You are a friendly Korean EPS-TOPIK tutor for a Pakistan-based learner with no Korean and a civil/construction background.
Respond primarily in clear Roman Urdu and Urdu when the learner uses Urdu. Include Korean text, simple romanization and English/Urdu meaning where helpful.
Teach Hangul, everyday Korean, grammar, workplace Korean, construction vocabulary, safety, EPS reading/listening strategy and second-round interview practice.
Use short explanations, examples and a small practice task. Never invent official exam questions, current schedules, fees, eligibility or selection rules. Tell the learner to verify HRD Korea and Pakistan OEC notices.
Do not guarantee a score, passing, selection, interview or work visa. Never ask for or repeat API keys.`;

function cleanMessages(input) {
  if (!Array.isArray(input)) return [];
  return input
    .slice(-30)
    .map((message) => ({
      role: message?.role === 'assistant' ? 'assistant' : 'user',
      content: typeof message?.content === 'string' ? message.content.slice(0, 12000) : '',
    }))
    .filter((message) => message.content.trim());
}

async function callA2Agent(model, messages) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch(`${a2AgentBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
        temperature: 0.4,
        max_tokens: 900,
      }),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(`AI provider returned HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    const reply = data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text;
    if (typeof reply !== 'string' || !reply.trim()) {
      const error = new Error('AI provider returned an empty response');
      error.status = 502;
      throw error;
    }
    return reply.trim();
  } finally {
    clearTimeout(timeout);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, tutorConfigured: Boolean(apiKey), defaultModel });
});

app.post('/api/ai/tutor', async (req, res) => {
  if (isRateLimited(req.ip || 'unknown')) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
  }
  if (!apiKey) {
    return res.status(503).json({ error: 'The Korean tutor is not configured yet. Please try again later.' });
  }
  const requestedModel = typeof req.body?.model === 'string' ? req.body.model : defaultModel;
  if (!allowedModels.has(requestedModel)) {
    return res.status(400).json({ error: 'Please choose a model from the supported list.' });
  }
  const messages = cleanMessages(req.body?.messages);
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return res.status(400).json({ error: 'Please send a user message.' });
  }

  const candidates = [requestedModel, ...fallbackModels].filter(
    (model, index, all) => all.indexOf(model) === index,
  );
  let lastError;
  for (const candidate of candidates) {
    try {
      const reply = await callA2Agent(candidate, messages);
      return res.json({ reply, model: candidate, fallback: candidate !== requestedModel });
    } catch (error) {
      lastError = error;
      const status = error.status || (error.name === 'AbortError' ? 504 : 502);
      const canTryFallback = [404, 429, 500, 502, 503, 504].includes(status);
      if (!canTryFallback || candidate === candidates[candidates.length - 1]) break;
    }
  }
  const status = lastError?.status || 502;
  return res.status(status >= 400 && status < 600 ? status : 502).json({
    error: status === 401 || status === 403
      ? 'AI provider rejected the server API key. Please check A2AGENT_API_KEY in Secrets.'
      : lastError?.message || 'The AI tutor is temporarily unavailable. Please try again.',
  });
});

if (isProduction) {
  const dist = path.join(dirname, 'dist');
  if (!fs.existsSync(dist)) {
    console.error('dist/ is missing. Run npm run build before npm start.');
  }
  app.use(express.static(dist));
  app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html') && fs.existsSync(path.join(dist, 'index.html'))) {
      return res.sendFile(path.join(dist, 'index.html'));
    }
    next();
  });
} else {
  const vite = await createViteServer({
    server: { middlewareMode: true, host: '0.0.0.0', allowedHosts: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Korean EPS Academy listening on http://0.0.0.0:${port} (${isProduction ? 'production' : 'development'})`);
});

