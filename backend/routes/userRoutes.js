const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const userController = require('../controllers/userController');

// All paths in here implicitly require the JWT auth token!
// @route   GET api/user/wishlist
router.get('/wishlist', auth, userController.getWishlist);

// @route   POST api/user/wishlist
// @access  Private
router.post('/wishlist', auth, userController.addWishlist);

// @route   DELETE api/user/wishlist/:id
// @access  Private
router.delete('/wishlist/:id', auth, userController.removeWishlist);

module.exports = router;
