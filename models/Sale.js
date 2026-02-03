const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema(
  {
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        price: {
          type: Number,
          required: true, 
        },
        itemDiscount: {
          type: Number,
          default: 0,
        },
      },
    ],

    totalAmount: {
      type: Number,
      required: true, 
    },

    discount: {
      type: Number,
      default: 0, 
    },

    finalAmount: {
      type: Number,
      required: true, 
    },

    paymentMode: {
      type: String,
      enum: ["cash", "upi"],
      required: true,
    },

    soldBy: {
      type: String,
      required: true, 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sale", saleSchema);
