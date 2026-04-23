const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.get('/', productController.getAll.bind(productController));
router.get('/:id', productController.getById.bind(productController));

router.use(authMiddleware);
router.post('/', roleMiddleware(['admin', 'super_admin']), uploadSingle, productController.create.bind(productController));
router.patch('/:id', roleMiddleware(['admin', 'super_admin']), uploadSingle, productController.update.bind(productController));
router.delete('/:id', roleMiddleware(['admin', 'super_admin']), productController.delete.bind(productController));

module.exports = router;
