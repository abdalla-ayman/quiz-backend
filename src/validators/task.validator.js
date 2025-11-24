const Joi = require("joi");

// Validator for creating a new task
const createTaskSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  dueDate: Joi.date().iso().required(),
});

// Validator for updating task status
const updateTaskSchema = Joi.object({
  status: Joi.string().valid("pending", "done").required(),
});

module.exports = {
  createTaskSchema,
  updateTaskSchema,
};
