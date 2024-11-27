const express = require("express");
const path = require("path");

const app = express();
const port = 8000;

// Serve static HTML from the root directory
app.use(express.static(path.join(__dirname, "/")));

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
