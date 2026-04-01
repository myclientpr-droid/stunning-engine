import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    index: true
  },

  name: {
    type: String,
    required: true
  },
  
  username: {
    type: String,
    unique: true,
    index: true,
    required: true,
  },

  avatar: {
    type: String
  },
  
  cover: {
    type: String,
    default: "",
  },

  googleId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },

  role: {
    type: String,
    enum: ["user", "admin", "editor"],
    default: "user"
  },

  bio: {
    type: String,
    maxlength: 300,
    default: ""
  },

  profession: {
    type: String,
    default: ""
  },

  location: {
    type: String,
    default: ""
  },

  website: {
    type: String,
    default: ""
  },

  lastLogin: {
    type: Date,
    default: Date.now
  },

  stories: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stories"
    }
  ],

  updates: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Updates"
    }
  ]

}, { timestamps: true });

const User =
  mongoose.models.User ||
  mongoose.model("User", UserSchema);

export default User;