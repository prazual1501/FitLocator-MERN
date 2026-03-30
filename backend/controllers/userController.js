const User = require('../models/User');

// Get User's entire wishlist of saved gyms
exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('wishlist');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    
    // Auto-clean any legacy string entries from old format and save back
    const hasLegacyStrings = user.wishlist.some(g => typeof g === 'string');
    if (hasLegacyStrings) {
      user.wishlist = user.wishlist.filter(g => g && typeof g === 'object' && g.id);
      await user.save();
    }

    res.json(user.wishlist);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Add a Gym Object to the Wishlist Array
exports.addWishlist = async (req, res) => {
  try {
    const { gym } = req.body;
    if (!gym || !gym.id) return res.status(400).json({ msg: 'Valid Gym object with ID is required' });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Check for duplicates
    if (user.wishlist.some(g => g && typeof g === 'object' ? g.id === gym.id : g === gym.id)) {
       return res.status(400).json({ msg: 'Gym is already in wishlist' });
    }

    // Fix backwards compatibility: if there are string IDs in wishlist, don't worry, just push the new object
    user.wishlist.push(gym);
    await user.save();
    
    res.json(user.wishlist);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Remove a Gym from the Wishlist Array
exports.removeWishlist = async (req, res) => {
  try {
    const gymId = req.params.id;
    
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Remove matching objects by id property, and also remove any legacy strings matching
    user.wishlist = user.wishlist.filter(g => {
      if (typeof g === 'string') return g !== gymId;
      return g?.id !== gymId;
    });
    await user.save();

    res.json(user.wishlist);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
