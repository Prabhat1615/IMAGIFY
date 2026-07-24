import express from "express";
import cors from "cors";
import config from "./config/env.js";
import connectDB from "./config/database.js";
import userRouter from "./routes/userRoutes.js";
import imageRouter from "./routes/imageRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

await connectDB();

app.use("/api/user", userRouter);
app.use("/api/image", imageRouter);
app.get("/", (req, res) => {
  return res.send("API WORKING");
});

app.listen(config.port, () => {
  console.log(`✓ Environment: ${config.nodeEnv}`);
  console.log(`✓ Server Running on Port ${config.port}`);
});