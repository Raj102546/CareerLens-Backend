const express = require("express");

require("dotenv").config();
const cors = require("cors");
const authRouter = require("./auth/auth.router");
const analyzerRouter = require("./analyzer/analyzer.router");
const errorHandler = require("./analyzer/analyzer.error");
const app = express();


app.use(cors({origin : "http://localhost:5173"}));
app.use(express.json());


app.use("/", authRouter);
app.use("/", analyzerRouter);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("server is running on 3000");
});
