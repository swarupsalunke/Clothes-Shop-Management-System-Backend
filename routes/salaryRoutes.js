const express = require("express");
const { calculateSalary, markSalaryPaid, getSalaryHistory } = require("../controllers/salaryController");

const router = express.Router();

router.get("/calculate", calculateSalary);

router.put("/pay/:id", markSalaryPaid);

router.get("/history", getSalaryHistory);


module.exports = router;
