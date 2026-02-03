
const mongoose = require("mongoose");

const salaryPaymentSchema = new mongoose.Schema(
  {
    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Worker",
      required: true,
    },
    month: Number,
    year: Number,
    salary: Number,
    status: {
      type: String,
      enum: ["paid", "unpaid"],
      default: "unpaid",
    },
    paidOn: Date,
    paymentMode: {
      type: String,
      enum: ["cash", "upi", "bank"],
      default: null,
    },
  },
  { timestamps: true }
);

salaryPaymentSchema.index(
  { worker: 1, month: 1, year: 1 },
  { unique: true }
);

module.exports = mongoose.model("SalaryPayment", salaryPaymentSchema);
