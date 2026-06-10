import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL || '');
    console.log("Connect Dn");
  } catch (error) {
    console.log(error, "error");
    process.exit(1);
  }
};


export default connectDB;