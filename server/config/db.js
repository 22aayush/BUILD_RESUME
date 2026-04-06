import mongoose from "mongoose";

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://goualaayush_db_user:resume123@cluster0.wf6neiu.mongodb.net/RESUME")
    .then(() => {
        console.log("MongoDB connected ✅");
    })
    .catch((err) => {
        console.log("MongoDB error ❌", err);
        process.exit(1);
    });
};

export default connectDB;