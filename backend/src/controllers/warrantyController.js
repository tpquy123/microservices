const axios = require('axios');
const Product = require('../models/Product');
const Warranty = require('../models/Warranty');
const WarrantyRequest = require('../models/WarrantyRequest');
const { v4: uuidv4 } = require('uuid');

// ─────────────────────────────────────────────
// HỖ TRỢ: ĐỒNG BỘ DỮ LIỆU TỪ WEB CHÍNH
// ─────────────────────────────────────────────
const fetchAndSyncProductFromMainWeb = async (searchTerm) => {
  try {
    const mainWebUrl = process.env.MAIN_WEB_API_URL;
    if (!mainWebUrl) return null;

    // Thử gọi API sang Web Chính để tra cứu
    const response = await axios.get(`${mainWebUrl}/products/lookup?q=${searchTerm}`);
    
    // Nếu có dữ liệu trả về từ Web Chính
    if (response.data && response.data.success && response.data.data) {
      const externalData = response.data.data;
      const externalProduct = externalData.product || externalData;

      if (!externalProduct.imei) return null;

      // 1. Tạo mới Product ở DB nội bộ của Web Bảo Hành
      const newProduct = await Product.create({
        name: externalProduct.name || 'Sản phẩm đồng bộ từ Web Chính',
        imei: externalProduct.imei,
        serial: externalProduct.serial || '',
        orderCode: externalProduct.orderCode || '',
        color: externalProduct.color || 'Mặc định',
        storage: externalProduct.storage || '-',
        purchaseDate: externalProduct.purchaseDate || new Date()
      });

      // 2. Tạo nhanh 1 Record Warranty mặc định 1 năm cho sản phẩm đồng bộ
      const startDate = new Date(newProduct.purchaseDate);
      const endDate = new Date(startDate);
      endDate.setFullYear(endDate.getFullYear() + 1);

      const newWarranty = await Warranty.create({
        product: newProduct._id,
        startDate: startDate,
        endDate: endDate,
        status: 'Active',
        type: 'Standard 12 Months'
      });

      return { product: newProduct, warranty: newWarranty };
    }
  } catch (error) {
    console.log(`[Sync] Không thể đồng bộ IMEI ${searchTerm} từ Web Chính:`, error.message);
  }
  return null;
};

// ─────────────────────────────────────────────
// GET /api/warranty/lookup?q=<imei | serial | orderCode>
// ─────────────────────────────────────────────
const lookupWarranty = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === '') {
      return res.status(400).json({ success: false, message: 'Vui lòng nhập IMEI, Serial hoặc mã đơn hàng.' });
    }

    const searchTerm = q.trim().toUpperCase();

    let product = await Product.findOne({
      $or: [
        { imei: searchTerm },
        { serial: searchTerm },
        { orderCode: searchTerm },
      ],
    });

    let warranty = null;

    if (!product) {
      // THỬ ĐỒNG BỘ: Nếu không tìm thấy ở DB nội bộ, thử gọi Web Chính
      const syncedData = await fetchAndSyncProductFromMainWeb(searchTerm);
      if (syncedData) {
        product = syncedData.product;
        warranty = syncedData.warranty;
      } else {
        return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm trên cả hệ thống nội bộ và Web Chính.' });
      }
    } else {
      // Đã có ở DB nội bộ, tiến hành tìm Warranty
      warranty = await Warranty.findOne({ product: product._id }).populate('product');
      if (!warranty) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy thông tin bảo hành cho sản phẩm này.' });
      }
    }

    return res.status(200).json({ success: true, data: { product, warranty } });
  } catch (error) {
    console.error('lookupWarranty error:', error);
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

// ─────────────────────────────────────────────
// GET /api/warranty/:id
// ─────────────────────────────────────────────
const getWarrantyById = async (req, res) => {
  try {
    const warranty = await Warranty.findById(req.params.id).populate('product');
    if (!warranty) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy thông tin bảo hành.' });
    }
    return res.status(200).json({ success: true, data: warranty });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

// ─────────────────────────────────────────────
// GET /api/warranty/history/:imei
// ─────────────────────────────────────────────
const getWarrantyHistory = async (req, res) => {
  try {
    const { imei } = req.params;
    const product = await Product.findOne({ imei: imei.toUpperCase() });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm.' });
    }

    const warranty = await Warranty.findOne({ product: product._id }).populate('product');
    const requests = await WarrantyRequest.find({ product: product._id })
      .populate('warranty')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: { product, warranty, requests },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

// ─────────────────────────────────────────────
// POST /api/warranty/request
// ─────────────────────────────────────────────
const createWarrantyRequest = async (req, res) => {
  try {
    const {
      imei,
      issueDescription,
      issueCategory,
      contactName,
      contactPhone,
      contactEmail,
      images,
    } = req.body;

    if (!imei || !issueDescription || !issueCategory || !contactName || !contactPhone) {
      return res.status(400).json({ success: false, message: 'Vui lòng điền đầy đủ thông tin bắt buộc.' });
    }

    let product = await Product.findOne({ imei: imei.trim().toUpperCase() });
    let warranty = null;

    if (!product) {
      // THỬ ĐỒNG BỘ: Nếu không tìm thấy, gọi sang Web Chính
      const syncedData = await fetchAndSyncProductFromMainWeb(imei.trim().toUpperCase());
      if (syncedData) {
        product = syncedData.product;
        warranty = syncedData.warranty;
      } else {
        return res.status(404).json({ success: false, message: 'Không tìm thấy sản phẩm với IMEI này.' });
      }
    } else {
      warranty = await Warranty.findOne({ product: product._id });
      if (!warranty) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy thông tin bảo hành.' });
      }
    }

    if (warranty.status === 'Expired') {
      return res.status(400).json({ success: false, message: 'Bảo hành đã hết hạn, không thể gửi yêu cầu.' });
    }

    if (warranty.status === 'Void') {
      return res.status(400).json({ success: false, message: 'Bảo hành đã bị hủy, không thể gửi yêu cầu.' });
    }

    const requestCode = `WR-${Date.now()}-${uuidv4().slice(0, 8).toUpperCase()}`;

    const newRequest = await WarrantyRequest.create({
      requestCode,
      warranty: warranty._id,
      product: product._id,
      issueDescription,
      issueCategory,
      contactName,
      contactPhone,
      contactEmail,
      images: images || [],
      currentStatus: 'Submitted',
      statusHistory: [
        {
          status: 'Submitted',
          note: 'Yêu cầu bảo hành đã được gửi thành công.',
          updatedBy: contactName,
        },
      ],
    });

    return res.status(201).json({
      success: true,
      message: 'Yêu cầu bảo hành đã được gửi thành công.',
      data: newRequest,
    });
  } catch (error) {
    console.error('createWarrantyRequest error:', error);
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

// ─────────────────────────────────────────────
// GET /api/warranty/request/:id
// ─────────────────────────────────────────────
const getWarrantyRequestById = async (req, res) => {
  try {
    const request = await WarrantyRequest.findOne({
      $or: [
        { _id: req.params.id.match(/^[a-f\d]{24}$/i) ? req.params.id : null },
        { requestCode: req.params.id.toUpperCase() },
      ],
    })
      .populate({ path: 'product' })
      .populate({ path: 'warranty' });

    if (!request) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy yêu cầu bảo hành.' });
    }

    return res.status(200).json({ success: true, data: request });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

// ─────────────────────────────────────────────
// PATCH /api/warranty/request/:id/status
// ─────────────────────────────────────────────
const updateRequestStatus = async (req, res) => {
  try {
    const { status, note, updatedBy, estimatedCompletion, resolution } = req.body;

    const request = await WarrantyRequest.findOne({
      $or: [
        { _id: req.params.id.match(/^[a-f\d]{24}$/i) ? req.params.id : null },
        { requestCode: req.params.id.toUpperCase() },
      ],
    });

    if (!request) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy yêu cầu bảo hành.' });
    }

    const validStatuses = ['Submitted', 'Received', 'Diagnosing', 'Repairing', 'Waiting for Parts', 'Repaired', 'Rejected', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Trạng thái không hợp lệ.' });
    }

    request.currentStatus = status;
    request.statusHistory.push({
      status,
      note: note || '',
      updatedBy: updatedBy || 'Admin',
    });

    if (estimatedCompletion) request.estimatedCompletion = estimatedCompletion;
    if (resolution) request.resolution = resolution;

    await request.save();

    return res.status(200).json({ success: true, message: 'Cập nhật trạng thái thành công.', data: request });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

// ─────────────────────────────────────────────
// GET /api/warranty/requests  (list all for admin)
// ─────────────────────────────────────────────
const getAllRequests = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = status ? { currentStatus: status } : {};
    const requests = await WarrantyRequest.find(filter)
      .populate('product')
      .populate('warranty')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await WarrantyRequest.countDocuments(filter);
    return res.status(200).json({ success: true, data: requests, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ.', error: error.message });
  }
};

module.exports = {
  lookupWarranty,
  getWarrantyById,
  getWarrantyHistory,
  createWarrantyRequest,
  getWarrantyRequestById,
  updateRequestStatus,
  getAllRequests,
};
