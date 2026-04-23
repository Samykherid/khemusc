const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/webhook', orderController.webhook);

router.use(authMiddleware);
router.post('/', orderController.create);

module.exports = router;
