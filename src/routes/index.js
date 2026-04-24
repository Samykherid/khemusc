const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const musicRoutes = require('./musicRoutes');
const merchRoutes = require('./merchRoutes');
const ticketRoutes = require('./ticketRoutes');
const videoRoutes = require('./videoRoutes');
const lineupRoutes = require('./lineupRoutes');
const productRoutes = require('./productRoutes');
const orderRoutes = require('./orderRoutes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/music', musicRoutes);
router.use('/merch', merchRoutes);
router.use('/tickets', ticketRoutes);
router.use('/videos', videoRoutes);
router.use('/lineup', lineupRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/test', require('./testRoutes'));

module.exports = router;
