const express = require('express');
const router = express.Router();
const lineupController = require('../controllers/lineupController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.get('/', lineupController.getAll.bind(lineupController));
router.get('/:id', lineupController.getById.bind(lineupController));

router.use(authMiddleware);
router.post('/', roleMiddleware(['admin', 'super_admin']), uploadSingle, lineupController.create.bind(lineupController));
router.patch('/:id', roleMiddleware(['admin', 'super_admin']), uploadSingle, lineupController.update.bind(lineupController));
router.delete('/:id', roleMiddleware(['admin', 'super_admin']), lineupController.delete.bind(lineupController));

module.exports = router;
