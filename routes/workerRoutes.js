const express = require("express");
const {
  addWorker,
  getWorkers,
  updateWorkerStatus,
  deleteWorker,
  updateWorker, 
} = require("../controllers/workerController");

const router = express.Router();

/* ADD WORKER */
router.post("/", addWorker);

/* GET ALL WORKERS */
router.get("/", getWorkers);

/* UPDATE WORKER DETAILS (EDIT) */
router.put("/:id", updateWorker); 

/* UPDATE WORKER STATUS */
router.put("/:id/status", updateWorkerStatus);

/* DELETE WORKER */
router.delete("/:id", deleteWorker);

module.exports = router;
