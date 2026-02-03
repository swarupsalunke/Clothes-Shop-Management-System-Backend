const express = require("express");
const {
  markAttendance,
  getTodayAttendance,
  getMonthlyAttendance,
  getWorkerAttendance,
  updateAttendance,
} = require("../controllers/attendanceController");

const router = express.Router();



router.post("/", markAttendance);
router.get("/today", getTodayAttendance);
router.get("/monthly", getMonthlyAttendance);
router.get("/worker", getWorkerAttendance);
router.put("/:id", updateAttendance);



module.exports = router;
