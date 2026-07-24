import mongoose from "mongoose";
import config from "./env.js";

const connectDB = async () => {
  mongoose.connection.on("connected", () => {
    console.log(`✓ MongoDB Connected`);
    console.log(`✓ Database: ${config.dbName}`);
  });

  mongoose.connection.on("error", (err) => {
    console.error(`✗ MongoDB connection error: ${err.message}`);
  });

  await mongoose.connect(`${config.mongodbUri}/${config.dbName}`);
};

export default connectDB;