import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  imagePublicId: {
    type: String,
    required: true,
  },
  authorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
  },
  author: {
    type: String,
    required: true,
  },
  authorImage: {
    type: String,
    default: "/author_img.png",
  },
}, {
  timestamps: true,
});
const Blogs = mongoose.models.Blogs || mongoose.model("Blogs", BlogSchema);
export default Blogs;