const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
//app.use(cors());
app.use(cors({
  origin: "https://mini-linkedin-4zon-3ikqyy46b-sunkara-amrutha-varshinis-projects.vercel.app",
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/users', require('./routes/users'));
app.get('/', (req, res) => {
  res.send('✅ Mini LinkedIn API is running!');
});


// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => console.error(err));
