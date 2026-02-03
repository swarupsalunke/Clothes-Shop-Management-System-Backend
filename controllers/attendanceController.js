const Attendance = require("../models/Attendance");


exports.markAttendance = async (req, res) => {
  try {
    const { workerId, status } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOneAndUpdate(
      { worker: workerId, date: today },
      { status },
      { upsert: true, new: true }
    );

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTodayAttendance = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.find({ date: today })
      .populate("worker", "name");

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getMonthlyAttendance = async (req, res) => {
  try {
    const { month, year } = req.query;

    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    endDate.setHours(23, 59, 59, 999);

    const attendance = await Attendance.find({
      date: {
        $gte: startDate,
        $lte: endDate,
      },
    }).populate("worker", "name");

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getWorkerAttendance = async (req, res) => {
  try {
    const { workerId, month, year } = req.query;

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    endDate.setHours(23, 59, 59, 999);

    const attendance = await Attendance.find({
      worker: workerId,
      date: { $gte: startDate, $lte: endDate },
    }).sort({ date: 1 });

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const attendance = await Attendance.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!attendance) {
      return res.status(404).json({ message: "Attendance not found" });
    }

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
