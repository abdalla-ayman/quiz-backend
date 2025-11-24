const { Task } = require("../models");

// Create a new task
const createTask = async (req, res) => {
  const { name, dueDate } = req.body;
  const { projectId } = req.params;

  const newTask = await Task.create({
    name,
    status: "pending",
    dueDate,
    projectId,
  });

  res.status(201).json(newTask);
};

// Get all tasks for a specific project
const getAllTasks = async (req, res) => {
  const { projectId } = req.params;
  const tasks = await Task.findAll({ where: { projectId } });
  res.status(200).json(tasks);
};

// Update a specific task by ID
const updateTaskById = async (req, res) => {
  const { taskId, projectId } = req.params;
  const { status } = req.body;

  const task = await Task.findOne({
    where: {
      id: taskId,
      projectId: projectId, // ensure it belongs to this project
    },
  });

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.status = status;
  await task.save();
  res.status(200).json(task);
};

module.exports = {
  createTask,
  getAllTasks,
  updateTaskById,
};
