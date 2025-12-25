const createApp = require('./src/server');

const app = createApp();

app.get('/', (req, res) => {
  res.send('Server is working');
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});
