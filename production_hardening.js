const http = require('http');

const port = process.env.PORT || process.argv[2] || 3000;

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Access-Control-Allow-Origin', '*');
}

const server = http.createServer((req, res) => {
  setSecurityHeaders(res);

  // CORS preflight
  if (req.method === 'OPTIONS' && req.url === '/health') {
    res.statusCode = 204;
    return res.end();
  }

  // GET /health
  if (req.method === 'GET' && req.url === '/health') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ ok: true }));
  }

  // GET /boom (імітація помилки)
  if (req.method === 'GET' && req.url === '/boom') {
    try {
      throw new Error('Boom!');
    } catch (e) {
      res.statusCode = 500;
      return res.end('Internal Server Error');
    }
  }

  res.statusCode = 404;
  res.end('Not Found');
});

server.listen(port);