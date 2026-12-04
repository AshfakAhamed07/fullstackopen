const mongoose = require("mongoose");
const { MONGODB_URI } = require("./utils/config");
const logger = require("./utils/logger");
const express = require("express");
const blogsRouter = require("./controllers/blogs");
const {
  requestLogger,
  unknownEndpoint,
  errorHandler,
} = require("./utils/middleware");

const app = express();

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    logger.info("Connected to MongoDB");
  })
  .catch((error) => {
    logger.error("Error connecting to MongoDB:", error.message);
  });

app.use(express.json());
app.use(requestLogger)
app.use("/api/blogs", blogsRouter);
app.use(unknownEndpoint);
app.use(errorHandler);

module.exports = app;
