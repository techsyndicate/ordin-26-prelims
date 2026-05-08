import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Please provide username"],
    unique: true,
  },
  email: {
    type: String,
    required: [true, "Please provide email"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Please provide a password"],
  },
  balance: {
    type: Number,
    required: true,
    default: 0,
  },
  tickets: {
    type: Array,
    required: false,
    default: [],
  },
  entryTicket: {
    type: Array,
    required: false,
    default: [],
  },
});

const User = mongoose.models.users || mongoose.model("users", userSchema);

export default User;
