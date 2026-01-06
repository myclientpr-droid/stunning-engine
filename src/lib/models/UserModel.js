import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  userId: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    enum: ["user", "author", "admin"],
    default: "user",
  },
  blogs: {
    type: [{
      mongoose.Schema.Types.ObjectId,
      ref: "Blogs",
    }]
  }
}, {
  timestamps: true,
});

const Users = mongoose.models.Users || mongoose.model("Users", UserSchema);

export default Users;
