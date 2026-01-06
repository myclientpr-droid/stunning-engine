import mongoose from 'mongoose';

const EmailSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please use a valid email address",
      ],
  },
  date: {
    type: Date,
    default: Date.now(),
  }
});

const Emails = mongoose.models.Emails || mongoose.model("Emails", EmailSchema);
export default Emails;