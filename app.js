// Import the Express library (like importing a tool)
const express = require('express');

// Create our web application
const app = express();

// Choose what port (door number) our app listens on
const port = 3000;

// When someone visits the home page ("/"), show them this
app.get('/', (req, res) => {
  res.send(`
    <h1>🎉 Hello World! I built this! 🎉</h1>
    <p>This is my first DevSecOps application!</p>
    <p>Date: ${new Date().toLocaleString()}</p>
    <a href="/health">Check if app is healthy</a>
  `);
});

// When someone visits "/health", show server status
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    message: 'App is running perfectly!',
    timestamp: new Date().toISOString() 
  });
});

// Start the web server and listen for visitors
app.listen(port, () => {
  console.log(`🚀 My app is running at http://localhost:${port}`);
  console.log('Press Ctrl+C to stop the server');
});