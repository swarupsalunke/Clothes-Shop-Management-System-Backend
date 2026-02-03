const Sale = require("../models/Sale");
const Product = require("../models/Product");


exports.createSale = async (req, res) => {
  try {
    const { items, soldBy, discount = 0, paymentMode } = req.body;

    
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in bill" });
    }

    if (!paymentMode || !["cash", "upi"].includes(paymentMode)) {
      return res.status(400).json({ message: "Invalid payment mode" });
    }

    let totalAmount = 0;
    const saleItems = [];

  
    for (let item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }

      const price = Number(product.price);
      const qty = Number(item.quantity);
      const itemDiscount = Number(item.itemDiscount || 0);

      if (qty <= 0 || price < 0) {
        return res.status(400).json({ message: "Invalid quantity or price" });
      }

      totalAmount += (price - itemDiscount) * qty;

      saleItems.push({
        product: product._id,
        quantity: qty,
        price,
        itemDiscount,
      });
    }

    const finalAmount = totalAmount - Number(discount || 0);

    if (finalAmount < 0) {
      return res
        .status(400)
        .json({ message: "Final amount cannot be negative" });
    }

   
    for (let item of saleItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    
    const sale = await Sale.create({
      items: saleItems,
      totalAmount,
      discount: Number(discount || 0),
      finalAmount,
      paymentMode,
      soldBy,
    });

    res.status(201).json({
      message: "Bill created successfully",
      sale,
    });
  } catch (error) {
    console.error("Create Sale Error:", error);
    res.status(500).json({ message: "Failed to create bill" });
  }
};



exports.getAllSales = async (req, res) => {
  try {
    const { date } = req.query;

    let filter = {};

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);

      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      filter.createdAt = { $gte: start, $lte: end };
    }

  const sales = await Sale.find(filter)
  .populate({
    path: "items.product",
    select: "name size",
    options: { strictPopulate: false },
  })
  .sort({ createdAt: -1 });


    res.json(sales);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.deleteSale = async (req, res) => {
  try {
    await Sale.findByIdAndDelete(req.params.id);
    res.json({ message: "Bill deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

      
