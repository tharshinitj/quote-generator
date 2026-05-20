require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Project = require("../models/Project");
const projects = require("./projects");

const seedProjects = async () => {
  try {
    await connectDB();
    await Project.deleteMany();
    await Project.insertMany(projects);
    console.log("Sample projects inserted successfully.");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedProjects();

