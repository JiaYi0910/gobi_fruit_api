const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
require("dotenv").config();

app.use(cors());
app.use(express.json());
app.use(express.static('images')); 

//靜態圖片服務
app.use("/images", express.static(path.join(__dirname, "images")));

// Routes
app.use("/customers", require("./routes/customers"));
app.use("/orders", require("./routes/orders"));
app.use("/weekly-fruits", require("./routes/weekly_fruits"));
app.use("/marketing", require("./routes/marketing"));  // <- 這裡會吃到 marketing.js

app.listen(process.env.PORT, () => {
  console.log(`🍊 Gobi API running at http://localhost:${process.env.PORT}`);
});
