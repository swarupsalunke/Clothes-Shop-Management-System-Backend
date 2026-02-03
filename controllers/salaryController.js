const Attendance = require("../models/Attendance");
const Worker = require("../models/Worker");
const PDFDocument = require("pdfkit");
const SalaryPayment = require("../models/SalaryPayment");

exports.calculateSalary = async (req, res) => {
  try {
    let { workerId, month, year } = req.query;

    month = Number(month);
    year = Number(year);

    if (!workerId || !month || !year) {
      return res.status(400).json({ message: "Invalid parameters" });
    }

    const worker = await Worker.findById(workerId);

    if (!worker || !worker.salary || isNaN(worker.salary)) {
      return res
        .status(400)
        .json({ message: "Worker salary is not set properly" });
    }

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    endDate.setHours(23, 59, 59, 999);

    const attendance = await Attendance.find({
      worker: workerId,
      date: { $gte: startDate, $lte: endDate },
    });

    const present = attendance.filter(a => a.status === "present").length;
    const halfDay = attendance.filter(a => a.status === "half-day").length;
    const absent = attendance.filter(a => a.status === "absent").length;

    const daysInMonth = new Date(year, month, 0).getDate();
    const perDaySalary = Number(worker.salary) / daysInMonth;

    const totalSalary =
      present * perDaySalary + halfDay * perDaySalary * 0.5;

    if (isNaN(totalSalary)) {
      return res
        .status(400)
        .json({ message: "Salary calculation failed" });
    }

    let payment = await SalaryPayment.findOne({
      worker: workerId,
      month,
      year,
    });

    if (!payment) {
      payment = await SalaryPayment.create({
        worker: workerId,
        month,
        year,
        salary: Math.round(totalSalary),
      });
    }

    res.json({
      present,
      halfDay,
      absent,
      salary: payment.salary,
      status: payment.status,
      paidOn: payment.paidOn,
      paymentMode: payment.paymentMode,
      paymentId: payment._id,
    });
  } catch (err) {
    console.error("Salary calculation error:", err);
    res.status(500).json({ message: "Salary calculation failed" });
  }
};


exports.markSalaryPaid = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentMode } = req.body;

    const payment = await SalaryPayment.findByIdAndUpdate(
      id,
      {
        status: "paid",
        paidOn: new Date(),
        paymentMode,
      },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({ message: "Salary record not found" });
    }

    res.json(payment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to mark salary as paid" });
  }
};




exports.getSalaryHistory = async (req, res) => {
  try {
    const { workerId } = req.query;

    if (!workerId) {
      return res.status(400).json({ message: "Worker required" });
    }

    const history = await SalaryPayment.find({ worker: workerId })
      .populate("worker", "name")
      .sort({ year: -1, month: -1 });

    res.json(history);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load salary history" });
  }
};
