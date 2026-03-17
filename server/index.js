const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const fs = require('fs');
const path = require('path');

const Dataset = require('./models/Dataset');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../client/dist')));

// API Routes
app.get('/api/datasets', async (req, res) => {
  try {
    const datasets = await Dataset.find({});
    res.json(datasets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/datasets/:name', async (req, res) => {
  try {
    const dataset = await Dataset.findOne({ name: req.params.name });
    if (!dataset) return res.status(404).json({ message: 'Dataset not found' });
    res.json(dataset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed route for local development
app.post('/api/seed', async (req, res) => {
  try {
    const rawData = fs.readFileSync(path.join(__dirname, 'data.json'));
    const data = JSON.parse(rawData);
    
    for (const [key, value] of Object.entries(data)) {
      await Dataset.findOneAndUpdate(
        { name: key },
        { name: key, data: value, description: `Dataset for ${key.replace('_', ' ')}` },
        { upsert: true, new: true }
      );
    }
    res.json({ message: 'Database seeded successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('/:path*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
