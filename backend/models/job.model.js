import mongoose, { Schema } from "mongoose";

export const JOB_TYPES = ["full-time", "part-time", "internship", "contract", "freelance"];
export const APPLICATION_STATUSES = ["wishlist", "applied", "interview", "offer", "rejected", "withdrawn"];

const jobSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    companyName: { type: String, required: [true, "Company name is required"], trim: true },
    roleName: { type: String, required: [true, "Role is required"], trim: true },
    packageMin: { type: Number, min: 0 }, // minimum package (e.g. LPA). Keep one unit across the app.
    jobType: { type: String, enum: JOB_TYPES, default: "full-time" },
    applicationStatus: { type: String, enum: APPLICATION_STATUSES, default: "applied" },
    jobUrl: { type: String, trim: true },
    notes: { type: String, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

// Fast "my jobs filtered by status, newest first"
jobSchema.index({ userId: 1, applicationStatus: 1, createdAt: -1 });

export const Job = mongoose.model("Job", jobSchema);


{/* 
// Best Practice 

 const page = 1;
 const limit = 10;

 const jobs = await Job.find({ user: userId })
    .skip((page - 1) * limit)
    .limit(limit);

*/}