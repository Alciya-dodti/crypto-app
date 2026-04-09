const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

// Home
app.get("/", (req, res) => {
  res.render("index");
});

// Handle form
app.post("/get-price", async (req, res) => {
  let symbol = req.body.symbol;

  // If custom selected
  if (symbol === "custom") {
    symbol = req.body.customSymbol;
  }

  symbol = symbol.toUpperCase();

  try {
    const response = await axios.get(
      `https://api.blockchain.com/v3/exchange/tickers/${symbol}`
    );

    const data = response.data;

    res.render("result", {
  symbol: data.symbol,
  price: data.last_trade_price,
  open: data.price_24h,
  volume: data.volume_24h,
  error: null   
});
  } catch (err) {
    res.render("result", {
      error: "Invalid symbol. Try BTC-USD, ETH-USD, etc."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});