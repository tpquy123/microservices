const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    imei: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    serial: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    orderCode: {
      type: String,
      trim: true,
      uppercase: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    productLine: {
      type: String,
      enum: ['iPhone', 'iPad', 'MacBook', 'Apple Watch', 'AirPods', 'Mac', 'Apple TV', 'HomePod', 'iPod', 'Other'],
      required: true,
    },
    color: { type: String, trim: true },
    storage: { type: String, trim: true },
    purchaseDate: { type: Date, required: true },
    purchasePrice: { type: Number },
    dealerName: { type: String, trim: true },
    dealerAddress: { type: String, trim: true },
    customerName: { type: String, trim: true },
    customerPhone: { type: String, trim: true },
    customerEmail: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
