require("dotenv").config();

const express = require("express");
const routes = require("./routes");
const cors = require("cors");
const { sequelize } = require("./models");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api", routes);

(async () => {
  try {
    await sequelize.authenticate();
    console.log("connected to the database");

    await sequelize.sync({ alter: true });
    console.log("Models synchronized");

    // Start server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
})();
