const Story = require("../models/Story");
const User = require("../models/User");

const getAllStories = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const total = await Story.countDocuments();
  const stories = await Story.find()
    .sort({ points: -1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    count: stories.length,
    stories,
  });
};

const getStoryById = async (req, res) => {
  const story = await Story.findById(req.params.id);

  if (!story) {
    return res
      .status(404)
      .json({ success: false, message: "Story not found" });
  }

  res.status(200).json({ success: true, story });
};

const toggleBookmark = async (req, res) => {
  const storyId = req.params.id;
  const userId = req.user._id;

  const story = await Story.findById(storyId);
  if (!story) {
    return res
      .status(404)
      .json({ success: false, message: "Story not found" });
  }

  const user = await User.findById(userId);
  const isBookmarked = user.bookmarks.includes(storyId);

  if (isBookmarked) {
    user.bookmarks = user.bookmarks.filter((id) => id.toString() !== storyId);
  } else {
    user.bookmarks.push(storyId);
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: isBookmarked ? "Bookmark removed" : "Bookmark added",
    isBookmarked: !isBookmarked,
    bookmarks: user.bookmarks,
  });
};

module.exports = { getAllStories, getStoryById, toggleBookmark };
