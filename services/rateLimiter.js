const rateLimit = require("express-rate-limit");

const createNoteLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: "Too many notes created. Please try again after a minute."
});

module.exports = createNoteLimiter;
