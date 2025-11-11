import express from "express";
import mongoose from "mongoose";
import bookRouter from "./route/bookRoute.js"

const app = express();
app.use(express.json());

const PORT = 8000;
const MONGO_URI = "mongodb://127.0.0.1:27017/books";

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`🚀 App is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error.message);
    process.exit(1); 
  }
}

app.use("/", bookRouter)

startServer();
