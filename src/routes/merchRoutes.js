const express = require('express');
const router = express.Router();
const merchController = require('../controllers/merchController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.get('/', merchController.getAll.bind(merchController));
router.get('/:id', merchController.getById.bind(merchController));

router.use(authMiddleware);
router.post('/', roleMiddleware(['admin', 'super_admin']), uploadSingle, merchController.create.bind(merchController));
router.patch('/:id', roleMiddleware(['admin', 'super_admin']), uploadSingle, merchController.update.bind(merchController));
router.delete('/:id', roleMiddleware(['admin', 'super_admin']), merchController.delete.bind(merchController));

module.exports = router;
