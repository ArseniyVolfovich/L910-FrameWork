const App = require('./framework');
const logger = require('./logger');
const jsonParser = require('./jsonParser');
const fs = require('fs');
const app = new App();
app.use(logger);
app.use(jsonParser);
app.get('/circus', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/circus.json'));
  res.json(data.circus)
});
app.get('/circus/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/circus.json'));
  const item = data.circus.find(c => c.id === req.params.id);
  item ? res.json(item) : res.status(404).json({ error: 'Circus not found' });
});
app.post('/circus', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/circus.json'));
  data.circus.push(req.body);
  fs.writeFileSync('./Data/circus.json', JSON.stringify(data, null, 2));
  res.status(201).json(req.body);
});
app.put('/circus/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/circus.json'));
  const index = data.circus.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Circus not found' });
  data.circus[index] = req.body;
  fs.writeFileSync('./Data/circus.json', JSON.stringify(data, null, 2));
  res.json(req.body);
});
app.patch('/circus/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/circus.json'));
  const item = data.circus.find(c => c.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Circus not found' });
  Object.assign(item, req.body);
  fs.writeFileSync('./Data/circus.json', JSON.stringify(data, null, 2));
  res.json(item);
});
app.delete('/circus/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/circus.json'));
  const index = data.circus.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Circus not found' });
  const deleted = data.circus.splice(index, 1);
  fs.writeFileSync('./Data/circus.json', JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});
app.get('/museum', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/museum.json'));
  res.json(data.museum);
});
app.get('/museum/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/museum.json'));
  const item = data.museum.find(m => m.id === req.params.id);
  item ? res.json(item) : res.status(404).json({ error: 'Museum not found' });
});
app.post('/museum', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/museum.json'));
  data.museum.push(req.body);
  fs.writeFileSync('./Data/museum.json', JSON.stringify(data, null, 2));
  res.status(201).json(req.body);
});
app.put('/museum/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/museum.json'));
  const index = data.museum.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Museum not found' });
  data.museum[index] = req.body;
  fs.writeFileSync('./Data/museum.json', JSON.stringify(data, null, 2));
  res.json(req.body);
});
app.patch('/museum/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/museum.json'));
  const item = data.museum.find(m => m.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Museum not found' });
  Object.assign(item, req.body);
  fs.writeFileSync('./Data/museum.json', JSON.stringify(data, null, 2));
  res.json(item);
});
app.delete('/museum/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/museum.json'));
  const index = data.museum.findIndex(m => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Museum not found' });
  const deleted = data.museum.splice(index, 1);
  fs.writeFileSync('./Data/museum.json', JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});
app.get('/agency', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/agency.json'));
  res.json(data.agency);
});
app.get('/agency/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/agency.json'));
  const item = data.agency.find(a => a.id === req.params.id);
  item ? res.json(item) : res.status(404).json({ error: 'Agency not found' });
});
app.post('/agency', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/agency.json'));
  data.agency.push(req.body);
  fs.writeFileSync('./Data/agency.json', JSON.stringify(data, null, 2));
  res.status(201).json(req.body);
});
app.put('/agency/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/agency.json'));
  const index = data.agency.findIndex(a => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Agency not found' });
  data.agency[index] = req.body;
  fs.writeFileSync('./Data/agency.json', JSON.stringify(data, null, 2));
  res.json(req.body);
});
app.patch('/agency/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/agency.json'));
  const item = data.agency.find(a => a.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Agency not found' });
  Object.assign(item, req.body);
  fs.writeFileSync('./Data/agency.json', JSON.stringify(data, null, 2));
  res.json(item);
});
app.delete('/agency/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./Data/agency.json'));
  const index = data.agency.findIndex(a => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Agency not found' });
  const deleted = data.agency.splice(index, 1);
  fs.writeFileSync('./Data/agency.json', JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});
app.listen(3000, () => console.log('Server started'));