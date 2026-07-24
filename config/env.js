import "dotenv/config";

const requiredVars = ["MONGODB_URI", "JWT_SECRET", "CLIPDROP_API"];

const missing = requiredVars.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(", ")}`);
  console.error("Create a .env file in the server folder based on .env.example");
  process.exit(1);
}

const config = {
  port: parseInt(process.env.PORT, 10) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongodbUri: process.env.MONGODB_URI,
  dbName: "imagify",
  jwtSecret: process.env.JWT_SECRET,
  clipdropApi: process.env.CLIPDROP_API,
};

export default config;