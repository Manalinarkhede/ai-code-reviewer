const express = require("express");
const cors = require('cors');
const app = express();
const aiRoutes = require("./routes/ai.route");

app.post("/", (req, res) => {
    console.log("Home route is working!");
})
app.use(express.json());
app.use(cors());
app.use("/ai", aiRoutes);

module.exports=app;