const http = require('http');
const { parse } = require('url');

function createServer() {
  const middlewares = [];
  const routes = [];

  const server = http.createServer((req, res) => {
    const parsedUrl = parse(req.url, true);

    req.path = parsedUrl.pathname;
    req.query = parsedUrl.query;
    req.params = {};
    req.body = null;

    res.statusCode = 200;

    res.status = (code) => {
      res.statusCode = code;
      return res;
    };

    res.send = (data) => {
      if (typeof data === 'object') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(data));
      } else {
        res.end(data);
      }
    };

    res.json = (data) => {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    };

    let index = 0;

    const next = (err) => {
      if (err) {
        res.status(500).send({ error: err.message || 'Internal Server Error' });
        return;
      }

      const middleware = middlewares[index++];
      if (middleware) {
        middleware(req, res, next);
      } else {
        handleRoute(req, res);
      }
    };

    next();
  });

  function handleRoute(req, res) {
    const route = routes.find(
      r => r.method === req.method && r.path === req.path
    );

    if (!route) {
      res.status(404).send({ error: 'Route not found' });
      return;
    }

    try {
      route.handler(req, res);
    } catch {
      res.status(500).send({ error: 'Route handler error' });
    }
  }

  return {
    listen(port, callback) {
      server.listen(port, callback);
    },

    use(middleware) {
      middlewares.push(middleware);
    },

    register(method, path, handler) {
      routes.push({ method, path, handler });
    }
  };
}

module.exports = createServer;
