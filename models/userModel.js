const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "User name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    address: {
      type: Array,
      default: [],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    userType: {
      type: String,
      enum: ["client", "admin", "vendor", "vehicle"],
      default: "client",
    },
    profile: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
