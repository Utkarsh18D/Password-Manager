import mongoose from "mongoose";

// 1. Correct the schema variable name
const mySchema = new mongoose.Schema({
  email: String,
  username: String,
  password: String
});

// 2. Correct export default syntax
export default mongoose.model("Review", mySchema);