const mongoose = require("mongoose");

const paymentSchema =
new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  amount: Number,

  paymentId: String,

  orderId: String,

  status: String
},
{
  timestamps: true
});

module.exports = mongoose.model(
  "Payment",
  paymentSchema
);