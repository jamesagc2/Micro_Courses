// This is the main server file. It connects to MongoDB, sets up middleware, and runs the Express API for managing courses.

require('dotenv').config();
const atlasUri = process.env.MONGODB_URI;
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const courseRoutes = require('./routes/courses');

const app = express(); 
const PORT = process.env.PORT || 5005;

app.use(cors());
app.use(express.json());

app.use('/api/courses', courseRoutes);

app.get('/', (req, res) => {
  res.send('API server is running');
});

mongoose.connect(atlasUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB Atlas connected');
  console.log('Using DB:', mongoose.connection.name);
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch(err => {
  console.error('MongoDB connection error:', err);
});
