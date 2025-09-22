const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(require('cors')());
require('dotenv').config();

// Routes
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});