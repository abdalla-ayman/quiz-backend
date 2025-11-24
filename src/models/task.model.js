const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const User = sequelize.define("Task", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "done"),
      defaultValue: "pending",
    },

    projectId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  });

  return User;
};
