const express = require("express");
const router = express.Router();
const {
  createProject,
  getAllProjects,
} = require("../controllers/project.controller");
const { validate, createProjectSchema } = require("../validators");

// Create a new project
router.post("/", validate(createProjectSchema), createProject);

// Get all projects
router.get("/", getAllProjects);

module.exports = router;
