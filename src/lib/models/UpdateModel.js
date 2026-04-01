const mongoose = require("mongoose");

const updateSchema = new mongoose.Schema(
  {
    // 🏷️ Title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // 🔗 Slug for URLs
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // 📰 Full content (markdown or HTML)
    content: {
      type: String,
      required: true,
    },

    // 📝 Short summary
    summary: {
      type: String,
      trim: true,
    },

    // 📂 Category (required)
    category: {
      type: String,
      required: true,
      enum: [
        "Politics",
        "Education",
        "Community",
        "Culture",
        "Technology",
        "Economy",
        "Environment",
        "Health",
        "Religion",
        "Human Rights",
        "Youth",
        "International",
        "Opinion",
        "Other"
      ],
      index: true,
    },

    // 👤 Author info
    author: {
      user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      name: String,
      avatar: String,
    },

    // 🏷️ Tags
    tags: {
      type: [String],
      default: [],
      index: true,
    },

    // 📢 Status
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "published",
      index: true,
    },

    // 📅 Publish date
    publishDate: {
      type: Date,
      default: Date.now,
      index: true,
    },

    // 🖼 Cover image
    coverImage: {
      url: String,
      publicId: String,
      caption: String,
    },

    // 🔗 Related links
    relatedLinks: {
      type: [String],
      default: [],
      index: true,
    },
    // 📊 Metrics (optional)
    metrics: {
      views: { type: Number, default: 0 },
      likes: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// Optional: fast lookup for slug + status
updateSchema.index({ slug: 1, status: 1 });

const Updates = mongoose.models.Updates || mongoose.model("Updates", updateSchema);
export default Updates;