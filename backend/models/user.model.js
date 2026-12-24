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
    fullName: { 
      type: String,
      trim: true,
      maxlength: 50 
    },
    photoUrl: { 
      type: String, 
      trim: true 
    },
    photoPublicId: { 
      type: String, 
      trim: true 
    }, // Cloudinary public_id, needed to delete/replace the photo
    gender: { 
      type: String, 
      enum: ["male", "female", "other", "prefer_not_to_say"] 
    },
    portfolioUrl: { 
      type: String, 
      trim: true 
    },
    githubUrl: { 
      type: String, 
      trim: true 
    },
    resumeUrl: { 
      type: String, 
      trim: true 
    },
    address: { 
      type: String, 
      trim: true, 
      maxlength: 250 
    },
    phone: {
      type: String,
      trim: true 
    },

    // ---- account state ----
    isEmailVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Hash a plain password (use in register controller)
userSchema.pre("save", async function(){
  if(!this.isModified("passwordHash")) return;

  this.passwordHash = bcrypt.hash(this.passwordHash, 10)
});

// Compare plain password with stored hash (use in login controller).
// Remember to load the doc with .select("+passwordHash")
userSchema.methods.isPasswordCorrect = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.passwordHash);
};

userSchema.methods.generateAccessToken = function(){
 
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      userName: this.userName,
      fullName: this.fullName
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    }
  )
 };

userSchema.methods.generateRefreshToken = function()
{
  return jwt.sign(
    {
      _id: this._id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY
    }
  )
}

export const User = mongoose.model("User", userSchema);


{/*
1. here we write LowerCase : true in username and email, it's means if we write 
   Reshugupta or resHUGUpta - it consider both as same.
   reshu@gmail.com or RESHU@gmail.com - same
  - we always prefer to keep username & email case-insensitive 

2. static method - for entire user model here this keyword refer to entire model
   normal method - for single user document in model.
  
3. Avoid arrow function because of "this" binding.

4. We keep refresh tokens lightweight for database efficiency and access tokens rich to avoid unnecessary 
   database lookups on every request.
*/}