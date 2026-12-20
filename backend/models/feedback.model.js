import mongoose, { Schema } from "mongoose";

const screenshotSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String }, // Cloudinary public_id
  },
  { _id: false }
);

const feedbackSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    // matches the 3 options on your FeedBack&Report page: bug / feature / general
    category: { type: String, enum: ["bug", "feature", "general"], required: true },
    subject: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    status: {
      type: String,
      enum: ["open", "in_review", "resolved", "closed"],
      default: "open",
    },
    screenshots: {
      type: [screenshotSchema],
      validate: [(arr) => arr.length <= 5, "Maximum 5 screenshots allowed"],
      default: [],
    },
    adminResponse: { type: String, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

feedbackSchema.index({ status: 1, createdAt: -1 }); // admin dashboard listing

export const Feedback = mongoose.model("Feedback", feedbackSchema);
