const sequelize = require("../config/db");

// Import models
const ProjectModel = require("./project.model");
const TaskModel = require("./task.model");

// Initialize models
Project = ProjectModel(sequelize);
Task = TaskModel(sequelize);

Task.belongsTo(Project, { foreignKey: "projectId" });
Project.hasMany(Task, { foreignKey: "projectId" });

module.exports = {
  sequelize,
  Project,
  Task,
};
