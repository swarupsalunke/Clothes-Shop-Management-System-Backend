const mongoose = require("mongoose");

const workerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 18,
    },
    phone: {
      type: String,
      required: true,
    },
    accountNumber: {
      type: String,
      required: true,
    },
    ifscCode: {
      type: String,
      required: true,
    },
    salary: {
      type: Number,
      required: true, 
      min: 0,
    },
    status: {
      type: String,
      enum: ["working", "left"],
      default: "working",
    },

  },
  { timestamps: true }
);

module.exports = mongoose.model("Worker", workerSchema);
