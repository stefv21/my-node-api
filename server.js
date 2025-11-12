const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// connect to MongoDB (use your Mongo EC2's private IP)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://172.31.19.48:27017/mydb';
const PORT = process.env.PORT || 80;

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));

app.get('/', (req, res) => {
  res.json({ message: 'API is running', mongo: MONGO_URI });
});

app.get('/movies', (req, res) => {
  res.json([
    { title: 'Movie 1' },
    { title: 'Movie 2' }
  ]);
});

app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
});
