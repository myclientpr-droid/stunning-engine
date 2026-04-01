import mongoose from "mongoose";

const StorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

// 📂 Story category
category: {
  type: String,
  required: true,
  enum: [
    "Camp",
    "Culture",
    "Resilience",
    "Education",
    "Faith",
    "Community",
    "Friendship",
    "Survival",
    "History",
    "Motivational",
    "Migration",
    "Childhood",
    "Women",
    "Leadership",
    "Tradition",
    "Conflict",
    "Dreams",
    "Health",
    "Personal",
    "Crisis",
    "Other",
  ],
  index: true,
},

    // 🏷 Tags (flexible, optional)
    tags: {
      type: [String],
      default: [],
      index: true,
    },

    content: {
      type: String,
      required: true,
    },

    // 🖼 Image
    image: {
      type: String,
      required: true,
    },

    imagePublicId: {
      type: String,
      required: true,
    },

    // ✍ Author
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    authorName: String,
    authorImage: String,
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
      index: true,
    },

    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Stories = mongoose.models.Stories || mongoose.model("Stories", StorySchema);

export default Stories;