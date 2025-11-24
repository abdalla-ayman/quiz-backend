const express = require("express");
const router = express.Router();

const taskRoutes = require("./task.route");
const projectRoutes = require("./project.route");

// Use task routes
router.use("/projects/:projectId/tasks", taskRoutes);

// Use project routes
router.use("/projects", projectRoutes);

module.exports = router;
