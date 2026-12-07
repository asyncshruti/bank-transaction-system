const express = require("express");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth.routes");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Ledger Backend API is running");
});

app.use("/api/auth", authRouter);

module.exports = app;
