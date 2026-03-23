const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['Submitted', 'Received', 'Diagnosing', 'Repairing', 'Waiting for Parts', 'Repaired', 'Rejected', 'Completed', 'Cancelled'],
    required: true,
  },
  note: { type: String },
  updatedAt: { type: Date, default: Date.now },
  updatedBy: { type: String, default: 'System' },
});

const warrantyRequestSchema = new mongoose.Schema(
  {
    requestCode: {
      type: String,
      unique: true,
      required: true,
    },
    warranty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Warranty',
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    issueDescription: {
      type: String,
      required: true,
      trim: true,
    },
    issueCategory: {
      type: String,
      enum: ['Screen', 'Battery', 'Camera', 'Speaker', 'Microphone', 'Charging Port', 'Software', 'Physical Damage', 'Other'],
      required: true,
    },
    images: [{ type: String }], // store URLs or base64
    currentStatus: {
      type: String,
      enum: ['Submitted', 'Received', 'Diagnosing', 'Repairing', 'Waiting for Parts', 'Repaired', 'Rejected', 'Completed', 'Cancelled'],
      default: 'Submitted',
    },
    statusHistory: [statusHistorySchema],
    estimatedCompletion: { type: Date },
    repairCenter: {
      name: { type: String },
      address: { type: String },
      phone: { type: String },
    },
    contactName: { type: String, required: true },
    contactPhone: { type: String, required: true },
    contactEmail: { type: String },
    resolution: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WarrantyRequest', warrantyRequestSchema);
