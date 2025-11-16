//server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser")

const app = express();
app.use(cors());
app.use(bodyParser.json());

//POST route to receive data from Google Form
app.post("/api/form-hook",(req, res) => {
  const{ productName, phone } = req.body;

  console.log("Form data received:");
  console.log("Product:", productName);
  console.log("Phone:", phone);

  //Example prices
  const prices = {
    "Option A": 5,
    "Option B": 10,
    "Option C": 15 
  };

  const amount = prices[productName] || 0;

  console.log(`Charging GHS ${amount}( for ${productName}`);
PORT
  //Respond to Google Apps Script
  res.json({
    success: true,
    message: `Payment simulated for ${phone} (${productName} = GHS ${amount})`
  });
});

// Start Server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});