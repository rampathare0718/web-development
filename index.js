const express = require("express");
const { connectMongoDb } = require("./connection");
const userRouter = require("./routes/user");
const { logReqRes } = require("./middlewares");

const app = express();
const PORT = 8000;

// Connect MongoDB
connectMongoDb("mongodb://127.0.0.1:27017/ram-database");

// Body parsers
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Logger middleware
app.use(logReqRes("log.txt"));

// Routes
app.use("/user", userRouter);

// Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
