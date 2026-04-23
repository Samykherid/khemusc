const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.get('/', videoController.getAll.bind(videoController));
router.get('/:id', videoController.getById.bind(videoController));

router.use(authMiddleware);
router.post('/', roleMiddleware(['admin', 'super_admin']), uploadSingle, videoController.create.bind(videoController));
router.patch('/:id', roleMiddleware(['admin', 'super_admin']), uploadSingle, videoController.update.bind(videoController));
router.delete('/:id', roleMiddleware(['admin', 'super_admin']), videoController.delete.bind(videoController));

module.exports = router;
