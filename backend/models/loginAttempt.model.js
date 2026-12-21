import mongoose, { Schema } from "mongoose";

// Brute-force protection. Store HASHES (not raw email / IP) for privacy.
const loginAttemptSchema = new Schema(
  {
    accountKeyHash: { type: String, required: true }, // hash of email/username
    ipAddressHash: { type: String, required: true },
    failedAttempts: { type: Number, default: 0, min: 0 },
    lockedUntil: { type: Date, default: null },
    lastAttemptAt: { type: Date, default: Date.now },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// One record per (account, ip) pair
loginAttemptSchema.index({ accountKeyHash: 1, ipAddressHash: 1 }, { unique: true });

// Auto-cleanup: delete records 24h after the last attempt
loginAttemptSchema.index({ lastAttemptAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 });

loginAttemptSchema.virtual("isLocked").get(function () {
  return !!this.lockedUntil && this.lockedUntil > new Date();
});

export const LoginAttempt = mongoose.model("LoginAttempt", loginAttemptSchema);
