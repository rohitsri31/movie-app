const express  = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(express.static('public'));
app.use('/api/movies', require('./routes/movies'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/moviedb')
  .then(() => { console.log('MongoDB connected'); app.listen(3000, () => console.log('Server on http://localhost:3000')); })
  .catch(err => { console.error('DB error:', err); process.exit(1); });
