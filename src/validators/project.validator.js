const Joi = require("joi");

// Validator for creating a new project
const createProjectSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(255).optional().allow(""),
});

module.exports = {
  createProjectSchema,
};
