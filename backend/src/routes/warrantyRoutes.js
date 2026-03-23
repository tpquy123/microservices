const express = require('express');
const router = express.Router();
const {
  lookupWarranty,
  getWarrantyById,
  getWarrantyHistory,
  createWarrantyRequest,
  getWarrantyRequestById,
  updateRequestStatus,
  getAllRequests,
} = require('../controllers/warrantyController');

// Lookup by IMEI / Serial / Order Code
// GET /api/warranty/lookup?q=<value>
router.get('/lookup', lookupWarranty);

// List all requests (admin)
// GET /api/warranty/requests
router.get('/requests', getAllRequests);

// Create warranty request
// POST /api/warranty/request
router.post('/request', createWarrantyRequest);

// Track specific request by ID or requestCode
// GET /api/warranty/request/:id
router.get('/request/:id', getWarrantyRequestById);

// Update request status (admin)
// PATCH /api/warranty/request/:id/status
router.patch('/request/:id/status', updateRequestStatus);

// Warranty history by IMEI
// GET /api/warranty/history/:imei
router.get('/history/:imei', getWarrantyHistory);

// Warranty detail by ID
// GET /api/warranty/:id
router.get('/:id', getWarrantyById);

module.exports = router;
