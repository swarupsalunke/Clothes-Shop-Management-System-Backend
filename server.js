const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const productRoutes = require("./routes/productRoutes");

const saleRoutes = require("./routes/saleRoutes");

const workerRoutes = require("./routes/workerRoutes");

const expenseRoutes = require("./routes/expenseRoutes");

const attendanceRoutes = require("./routes/attendanceRoutes");

const salaryRoutes = require("./routes/salaryRoutes");

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sales", saleRoutes);
app.use("/api/workers", workerRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/salary", salaryRoutes);


app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
