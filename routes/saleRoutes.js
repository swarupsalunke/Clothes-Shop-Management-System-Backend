const express = require("express");
const { createSale, getAllSales, deleteSale } = require("../controllers/saleController");

const router = express.Router();


router.post("/", createSale);

router.get("/", getAllSales); 

router.delete("/:id", deleteSale);


module.exports = router;
