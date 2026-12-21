import mongoose, { Schema } from "mongoose";

const refreshTokenSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    // Store only a hash (e.g. SHA-256) of the token, never the raw token.
    tokenHash: { type: String, required: true, unique: true },
    deviceInfo: { type: String, trim: true }, // e.g. user-agent
    ipAddress: { type: String, trim: true },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date, default: null }, // set on logout / token rotation
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// TTL index: MongoDB auto-deletes the doc once expiresAt has passed.
refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

refreshTokenSchema.virtual("isActive").get(function () {
  return !this.revokedAt && this.expiresAt > new Date();
});

export const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema);
