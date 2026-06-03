const mongoose = require("mongoose");

const planSchema = new mongoose.Schema({
  name: String,

  price: Number,

  duration: Number
});

module.exports = mongoose.model(
  "Plan",
  planSchema
);