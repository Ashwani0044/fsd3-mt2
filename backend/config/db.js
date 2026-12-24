const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required to connect to MongoDB.");
  }

  await mongoose.connect(uri, { dbName: "audacity" });
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

module.exports = connectDB;
