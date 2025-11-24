// Export all validators
const validate = require("./validate");
const taskValidator = require("./task.validator");
const projectValidator = require("./project.validator");

module.exports = {
  validate,
  ...taskValidator,
  ...projectValidator,
};
