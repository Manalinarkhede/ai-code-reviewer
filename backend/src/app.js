const express = require("express");
const cors = require('cors');
const app = express();
const aiRoutes = require("./routes/ai.route");

app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  methods: ["GET", "POST"],
}));
app.use(express.json());
app.use("/ai", aiRoutes);

app.get("/", (req, res) => {
  res.send("AI Code Reviewer API is live!");
});

module.exports = app;