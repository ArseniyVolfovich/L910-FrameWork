const createServer = require('./createServer');

function createApp() {
  const app = createServer();

  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

  methods.forEach(method => {
    app[method.toLowerCase()] = (path, handler) => {
      app.register(method, path, handler);
    };
  });

  return app;
}

module.exports = createApp;
