const express = require("express");
const { sum } = require("./math");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`CI/CD demo app is running. 2 + 3 = ${sum(2, 3)}`);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
