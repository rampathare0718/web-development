const mongoose=require("mongoose");

const userSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true
    },
    first_name: {
      type: String,
      required: true,
      trim: true
    },
    last_name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true
    },
    job_title: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true // adds createdAt & updatedAt
  }
);

const User=mongoose.model("user",userSchema);
module.exports=User;