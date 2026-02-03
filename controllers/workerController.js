const Worker = require("../models/Worker");


exports.addWorker = async (req, res) => {
  try {
    const {
      name,
      age,
      phone,
      accountNumber,
      ifscCode,
      salary,
    } = req.body;

    if (age < 18) {
      return res
        .status(400)
        .json({ message: "Worker age must be 18 or above" });
    }

    if (salary <= 0) {
      return res
        .status(400)
        .json({ message: "Salary must be greater than 0" });
    }

    const worker = await Worker.create({
      name,
      age,
      phone,
      accountNumber,
      ifscCode,
      salary,
    });

    res.status(201).json({
      message: "Worker added successfully",
      worker,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.getWorkers = async (req, res) => {
  try {
    const workers = await Worker.find().sort({ createdAt: -1 });
    res.json(workers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



exports.updateWorkerStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const worker = await Worker.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(worker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteWorker = async (req, res) => {
  try {
    await Worker.findByIdAndDelete(req.params.id);
    res.json({ message: "Worker deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateWorker = async (req, res) => {
  try {
    const worker = await Worker.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!worker) {
      return res.status(404).json({ message: "Worker not found" });
    }

    res.json(worker);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
