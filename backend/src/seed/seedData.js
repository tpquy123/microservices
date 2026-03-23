require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Warranty = require('../models/Warranty');
const WarrantyRequest = require('../models/WarrantyRequest');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/warranty_db';

const sampleProducts = [
  {
    imei: '355424090000001',
    serial: 'FVFXQ2AEPLH1',
    orderCode: 'ORD-2024-001',
    productName: 'iPhone 15 Pro Max 256GB Natural Titanium',
    productLine: 'iPhone',
    color: 'Natural Titanium',
    storage: '256GB',
    purchaseDate: new Date('2024-01-15'),
    purchasePrice: 34990000,
    dealerName: 'Apple Store Vietnam',
    dealerAddress: '72 Lê Thánh Tôn, Q.1, TP.HCM',
    customerName: 'Nguyễn Văn An',
    customerPhone: '0912345678',
    customerEmail: 'nguyenvanan@gmail.com',
  },
  {
    imei: '355424090000002',
    serial: 'FVFXQ2AEPLH2',
    orderCode: 'ORD-2024-002',
    productName: 'iPhone 14 128GB Midnight',
    productLine: 'iPhone',
    color: 'Midnight',
    storage: '128GB',
    purchaseDate: new Date('2023-06-10'),
    purchasePrice: 22990000,
    dealerName: 'FPT Shop',
    dealerAddress: '123 Nguyễn Trãi, Q.5, TP.HCM',
    customerName: 'Trần Thị Bình',
    customerPhone: '0987654321',
    customerEmail: 'tranthibinh@gmail.com',
  },
  {
    imei: '355424090000003',
    serial: 'FVFXQ2AEPLH3',
    orderCode: 'ORD-2023-050',
    productName: 'MacBook Pro 14" M3 Pro 512GB Space Black',
    productLine: 'MacBook',
    color: 'Space Black',
    storage: '512GB',
    purchaseDate: new Date('2023-11-20'),
    purchasePrice: 62990000,
    dealerName: 'CellphoneS',
    dealerAddress: '78 Hoàng Diệu 2, TP.Thủ Đức, TP.HCM',
    customerName: 'Lê Minh Cường',
    customerPhone: '0901122334',
    customerEmail: 'leminhcuong@gmail.com',
  },
  {
    imei: '355424090000004',
    serial: 'FVFXQ2AEPLH4',
    orderCode: 'ORD-2022-100',
    productName: 'Apple Watch Series 9 45mm Midnight Aluminum',
    productLine: 'Apple Watch',
    color: 'Midnight Aluminum',
    storage: 'N/A',
    purchaseDate: new Date('2022-09-25'),
    purchasePrice: 12990000,
    dealerName: 'Thế Giới Di Động',
    dealerAddress: '200 Lý Chính Thắng, Q.3, TP.HCM',
    customerName: 'Phạm Thị Dung',
    customerPhone: '0933445566',
    customerEmail: 'phamthidung@gmail.com',
  },
  {
    imei: '355424090000005',
    serial: 'FVFXQ2AEPLH5',
    orderCode: 'ORD-2024-075',
    productName: 'iPad Pro 12.9" M2 WiFi 256GB Space Gray',
    productLine: 'iPad',
    color: 'Space Gray',
    storage: '256GB',
    purchaseDate: new Date('2024-02-28'),
    purchasePrice: 29990000,
    dealerName: 'Apple Store Vietnam',
    dealerAddress: '72 Lê Thánh Tôn, Q.1, TP.HCM',
    customerName: 'Hoàng Văn Em',
    customerPhone: '0966778899',
    customerEmail: 'hoaneme@gmail.com',
  },
];

const getWarrantyDates = (purchaseDate, months) => {
  const start = new Date(purchaseDate);
  const end = new Date(purchaseDate);
  end.setMonth(end.getMonth() + months);
  return { startDate: start, endDate: end };
};

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await WarrantyRequest.deleteMany({});
    await Warranty.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${products.length} products`);

    // Warranty durations: 12m, 12m, 12m, 12m, 24m (AppleCare+)
    const warrantyConfigs = [
      { months: 12, type: 'Standard' },
      { months: 12, type: 'Standard' },
      { months: 12, type: 'Standard' },
      { months: 12, type: 'Standard' },
      { months: 24, type: 'AppleCare+' },
    ];

    const warranties = [];
    for (let i = 0; i < products.length; i++) {
      const { startDate, endDate } = getWarrantyDates(products[i].purchaseDate, warrantyConfigs[i].months);
      const w = await Warranty.create({
        product: products[i]._id,
        warrantyType: warrantyConfigs[i].type,
        startDate,
        endDate,
        coverageDetails: {
          hardware: true,
          accidentalDamage: warrantyConfigs[i].type === 'AppleCare+',
          technicalSupport: true,
        },
      });
      warranties.push(w);
    }
    console.log(`✅ Inserted ${warranties.length} warranties`);

    // Sample warranty request for product 1
    const { v4: uuidv4 } = require('uuid');
    await WarrantyRequest.create({
      requestCode: `WR-SEED-${uuidv4().slice(0, 8).toUpperCase()}`,
      warranty: warranties[0]._id,
      product: products[0]._id,
      issueDescription: 'Màn hình xuất hiện các điểm chết, hiển thị bất thường sau khi rơi nhẹ.',
      issueCategory: 'Screen',
      contactName: 'Nguyễn Văn An',
      contactPhone: '0912345678',
      contactEmail: 'nguyenvanan@gmail.com',
      currentStatus: 'Diagnosing',
      repairCenter: {
        name: 'Apple Authorized Service - Q.1',
        address: '15 Ngô Đức Kế, Q.1, TP.HCM',
        phone: '028 3822 1234',
      },
      statusHistory: [
        { status: 'Submitted', note: 'Yêu cầu đã được gửi.', updatedBy: 'Nguyễn Văn An' },
        { status: 'Received', note: 'Thiết bị đã được nhận tại trung tâm.', updatedBy: 'Staff' },
        { status: 'Diagnosing', note: 'Đang kiểm tra và chẩn đoán lỗi.', updatedBy: 'Technician' },
      ],
    });
    console.log('✅ Inserted sample warranty request');

    console.log('\n🎉 Seed completed successfully!\n');
    console.log('Sample data:');
    sampleProducts.forEach((p, i) => {
      console.log(`  [${i + 1}] IMEI: ${p.imei} | Serial: ${p.serial} | Order: ${p.orderCode}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seed();
