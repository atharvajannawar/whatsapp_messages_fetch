- Import Express.js
const express = require('express');

// Create an Express app
@@ -26,12 +25,12 @@ app.get('/', (req, res) => {
// Route for POST requests
app.post('/', (req, res) => {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  console.log(⁠ \n\nWebhook received ${timestamp}\n ⁠);
  console.log(`\n\nWebhook received ${timestamp}\n`);
  console.log(JSON.stringify(req.body, null, 2));
  res.status(200).end();
});

// Start the server
app.listen(port, () => {
  console.log(⁠ \nListening on port ${port}\n ⁠);
  console.log(`\nListening on port ${port}\n`);
});
