const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.use(authMiddleware);

router.get('/me', userController.getMe);
router.patch('/me', uploadSingle, userController.updateMe);
router.get('/me/orders', userController.getMyOrders);

module.exports = router;
