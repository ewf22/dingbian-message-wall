const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const DATA_DIR = __dirname;
const DATA_FILE = path.join(DATA_DIR, 'server-data.json');
const PORT = process.env.PORT || 3000;

const DEFAULT_STATE = {
  posts: [],
  comments: {},
  interactions: {},
  ui: {}
};

function loadState() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_STATE, null, 2), 'utf8');
      return structuredClone(DEFAULT_STATE);
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      posts: Array.isArray(parsed.posts) ? parsed.posts : [],
      comments: parsed.comments && typeof parsed.comments === 'object' ? parsed.comments : {},
      interactions: parsed.interactions && typeof parsed.interactions === 'object' ? parsed.interactions : {},
      ui: parsed.ui && typeof parsed.ui === 'object' ? parsed.ui : {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf8');
}

function send(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const method = (req.method || 'GET').toUpperCase();
  const pathname = parsedUrl.pathname || '/';

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  if (pathname === '/api/health') {
    send(res, 200, { ok: true, time: new Date().toISOString() });
    return;
  }

  const state = loadState();

  if (pathname === '/api/state' && method === 'GET') {
    send(res, 200, state);
    return;
  }

  if (pathname === '/api/state' && method === 'PUT') {
    try {
      const body = await readBody(req);
      const nextState = {
        posts: Array.isArray(body.posts) ? body.posts : state.posts,
        comments: body.comments && typeof body.comments === 'object' ? body.comments : state.comments,
        interactions: body.interactions && typeof body.interactions === 'object' ? body.interactions : state.interactions,
        ui: body.ui && typeof body.ui === 'object' ? body.ui : state.ui
      };
      saveState(nextState);
      send(res, 200, { ok: true, state: nextState });
    } catch (error) {
      send(res, 400, { ok: false, error: 'Invalid JSON body' });
    }
    return;
  }

  if (pathname === '/api/reset' && method === 'POST') {
    saveState(structuredClone(DEFAULT_STATE));
    send(res, 200, { ok: true });
    return;
  }

  send(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
