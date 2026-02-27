const express = require('express');
const cors = require('cors');
const config = require('./config');
const apiRoutes = require('./routes/apiRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', apiRoutes);

app.listen(config.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend server running on port ${config.port}`);
});

