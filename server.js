require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

// REGISTER USER
app.post("/register", (req, res) => {
  const user = {
    id: users.length + 1,
    ...req.body,
    balance: 0
  };
  users.push(user);
  res.json(user);
});

// TRADE SYSTEM (EVEN / ODD)
app.post("/trade", (req, res) => {
  const { userId, amount, type } = req.body;

  let user = users.find(u => u.id === userId);

  if (!user || user.balance < amount) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  let digit = Math.floor(Math.random() * 10);

  let win =
    (type === "EVEN" && digit % 2 === 0) ||
    (type === "ODD" && digit % 2 !== 0);

  if (win) user.balance += amount;
  else user.balance -= amount;

  res.json({
    digit,
    result: win ? "WIN" : "LOSS",
    balance: user.balance
  });
});

// START SERVER
app.listen(3000, () => {
  console.log("Gammabinary running on port 3000");
});
