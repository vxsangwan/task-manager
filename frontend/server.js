import express from 'express';
const app = express();

const API_BASE = process.env.API_BASE || 'http://localhost:3000';

app.get('/config.js', (req, res) => {
  res.type('application/javascript').send(`window.API_BASE="${API_BASE}";`);
});

app.use(express.static('public'));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Frontend running on port ${PORT}`));