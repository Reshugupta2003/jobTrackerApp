import mongoose, { Schema } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 20,
      match: [/^[a-z][a-z0-9_]*$/, "Only letters, numbers and underscores; must start with a letter"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },
    // Always store the bcrypt hash, never the plain password.
    // select:false => hidden by default, use .select("+passwordHash") at login.
    passwordHash: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },

    // ---- profile ----
    fullName: { type: String, trim: true, maxlength: 80 },
    photoUrl: { type: String, trim: true },
    photoPublicId: { type: String, trim: true }, // Cloudinary public_id, needed to delete/replace the photo
    gender: { type: String, enum: ["male", "female", "other", "prefer_not_to_say"] },
    portfolioUrl: { type: String, trim: true },
    githubUrl: { type: String, trim: true },
    resumeUrl: { type: String, trim: true },
    address: { type: String, trim: true, maxlength: 250 },
    phone: { type: String, trim: true },

    // ---- account state ----
    isEmailVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash a plain password (use in register controller)
userSchema.statics.hashPassword = function (plainPassword) {
  return bcrypt.hash(plainPassword, 10);
};

// Compare plain password with stored hash (use in login controller).
// Remember to load the doc with .select("+passwordHash")
userSchema.methods.isPasswordCorrect = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.passwordHash);
};

export const User = mongoose.model("User", userSchema);
