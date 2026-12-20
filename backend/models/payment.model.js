import mongoose, { Schema } from "mongoose";

const paymentSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    provider: { type: String, enum: ["razorpay", "stripe", "paypal"], required: true },
    providerOrderId: { type: String, trim: true },
    providerPaymentId: { type: String, trim: true },
    // Store money in the smallest unit (paise for INR, cents for USD) to avoid float errors.
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, uppercase: true, default: "INR" },
    status: {
      type: String,
      enum: ["created", "pending", "paid", "failed", "refunded"],
      default: "created",
    },
    message: { type: String, trim: true }, // gateway message / failure reason
  },
  { timestamps: true }
);

// Unique only when the field exists (sparse), so a "created" order without paymentId yet is fine.
paymentSchema.index({ provider: 1, providerOrderId: 1 }, { unique: true, sparse: true });
paymentSchema.index({ provider: 1, providerPaymentId: 1 }, { unique: true, sparse: true });

export const Payment = mongoose.model("Payment", paymentSchema);
