const { uploadResume, getAnalysis } = require("./analyzer.controller");
const upload = require("./analyzer.middleware");
const { Router } = require("express");

const analyzerRouter = Router();

analyzerRouter.post("/uploads", upload.single("resume"), uploadResume);
analyzerRouter.get("/result/:id", getAnalysis);

module.exports = analyzerRouter;