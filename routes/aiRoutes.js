const express = require('express');
const aiController = require('../controllers/aiController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply protect middleware to all routes in this router
router.use(protect);

router.get('/free-model', aiController.getFreeModel);
router.post('/premium-model', restrictTo('Premium_User', 'Admin'), aiController.generatePremiumAsset);
router.delete('/purge-cache', restrictTo('Admin'), aiController.purgeCache);

module.exports = router;
