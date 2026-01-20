import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config();

const connectDB = async () => {
  const mongo_uri = process.env.MONGO_URI;

  try {
    await mongoose.connect(mongo_uri).then(() => {
      console.log("connected successfully to the Db");
    });
  } catch (error) {
    console.log("error connecting Db", error);
  }
};

export default connectDB;
