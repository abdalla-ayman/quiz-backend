const express = require("express");
const {
  createTask,
  getAllTasks,
  updateTaskById,
} = require("../controllers/task.controller");
const {
  validate,
  createTaskSchema,
  updateTaskSchema,
} = require("../validators");

const router = express.Router({ mergeParams: true });
// Create a new task
router.post("/", validate(createTaskSchema), createTask);

// Get all tasks
router.get("/", getAllTasks);

// Update a specific task by ID
router.patch("/:taskId/status", validate(updateTaskSchema), updateTaskById);

module.exports = router;
