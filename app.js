const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  const host = process.env.HOSTNAME;
  res.send(`Hello from container: ${host}`);
});

app.listen(port, () => console.log(`App running on port ${port}`));