const { Project } = require("../models");

// Create a new project
const createProject = async (req, res) => {
  const { name, description } = req.body;

  const newProject = await Project.create({ name, description });
  res.status(201).json(newProject);
};

// Get all projects
const getAllProjects = async (req, res) => {
  const projects = await Project.findAll();
  res.status(200).json(projects);
};

module.exports = {
  createProject,
  getAllProjects,
};
