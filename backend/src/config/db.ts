import mongoose from "mongoose";

const connectDB = async () => {

  try {

    console.log("Connecting to MongoDB...");

    const conn = await mongoose.connect(
      process.env.MONGO_URI as string
    );

    console.log(
      `MongoDB Connected: ${conn.connection.host}`
    );

  } catch (error) {

    console.log(
      "MongoDB Connection Error"
    );

    console.log(error);
  }
};

export default connectDB;