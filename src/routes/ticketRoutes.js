const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { uploadSingle } = require('../middlewares/uploadMiddleware');

router.get('/', ticketController.getAll.bind(ticketController));
router.get('/:id', ticketController.getById.bind(ticketController));

router.use(authMiddleware);
router.post('/', roleMiddleware(['admin', 'super_admin']), uploadSingle, ticketController.create.bind(ticketController));
router.patch('/:id', roleMiddleware(['admin', 'super_admin']), uploadSingle, ticketController.update.bind(ticketController));
router.delete('/:id', roleMiddleware(['admin', 'super_admin']), ticketController.delete.bind(ticketController));

module.exports = router;
