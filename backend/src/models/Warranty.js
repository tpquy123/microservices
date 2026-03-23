const mongoose = require('mongoose');

const warrantySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    warrantyType: {
      type: String,
      enum: ['Standard', 'AppleCare+', 'Extended', 'Limited'],
      default: 'Standard',
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['Active', 'Expired', 'Void', 'Pending'],
      default: 'Active',
    },
    coverageDetails: {
      hardware: { type: Boolean, default: true },
      accidentalDamage: { type: Boolean, default: false },
      technicalSupport: { type: Boolean, default: true },
    },
    notes: { type: String },
  },
  { timestamps: true }
);

// Auto-calculate status based on endDate before saving
warrantySchema.pre('save', function (next) {
  if (this.endDate < new Date()) {
    this.status = 'Expired';
  } else {
    if (this.status !== 'Void') this.status = 'Active';
  }
  next();
});

// Virtual: days remaining
warrantySchema.virtual('daysRemaining').get(function () {
  const now = new Date();
  if (this.endDate < now) return 0;
  const diff = Math.ceil((this.endDate - now) / (1000 * 60 * 60 * 24));
  return diff;
});

warrantySchema.set('toJSON', { virtuals: true });
warrantySchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Warranty', warrantySchema);
