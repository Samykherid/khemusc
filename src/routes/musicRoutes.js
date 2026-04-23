const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.get('/', musicController.getAll.bind(musicController));
router.get('/:id', musicController.getById.bind(musicController));

router.use(authMiddleware);
router.post('/', roleMiddleware(['admin', 'super_admin']), uploadSingle, musicController.create.bind(musicController));
router.patch('/:id', roleMiddleware(['admin', 'super_admin']), uploadSingle, musicController.update.bind(musicController));
router.delete('/:id', roleMiddleware(['admin', 'super_admin']), musicController.delete.bind(musicController));

module.exports = router;
