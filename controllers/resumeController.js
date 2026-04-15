const User = require('../models/User');

// @desc    Get all resumes for logged-in user
// @route   GET /api/resumes
// @access  Private
const getResumes = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    return res.status(200).json({
      resumes: user.resumes || [],
      downloadCount: user.downloadCount || 0,
      premiumUnlocked: user.premiumUnlocked || false,
    });
  } catch (error) {
    console.error('Get resumes error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Save/update all resumes for logged-in user
// @route   PUT /api/resumes
// @access  Private
const saveResumes = async (req, res) => {
  try {
    const { resumes } = req.body;
    if (!Array.isArray(resumes)) {
      return res.status(400).json({ message: 'resumes must be an array' });
    }
    await User.findByIdAndUpdate(req.user.id, { resumes }, { new: true });
    return res.status(200).json({ message: 'Resumes saved successfully' });
  } catch (error) {
    console.error('Save resumes error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Increment download count
// @route   POST /api/resumes/download
// @access  Private
const incrementDownload = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $inc: { downloadCount: 1 } },
      { new: true }
    );
    return res.status(200).json({ downloadCount: user.downloadCount });
  } catch (error) {
    console.error('Download count error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Unlock premium for user
// @route   POST /api/resumes/premium
// @access  Private
const unlockPremium = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { premiumUnlocked: true });
    return res.status(200).json({ message: 'Premium unlocked', premiumUnlocked: true });
  } catch (error) {
    console.error('Premium unlock error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getResumes, saveResumes, incrementDownload, unlockPremium };
