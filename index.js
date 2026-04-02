const express = require("express");
const { uvPath } = require("@titaniumnetwork-dev/ultraviolet");

const app = express();

// Serve Ultraviolet files
app.use("/uv/", express.static(uvPath));

// Basic homepage
app.get("/", (req, res) => {
  res.send(`
    <h1>Proxy</h1>
    <form action="/uv/">
      <input name="url" placeholder="Enter URL">
      <button type="submit">Go</button>
    </form>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
