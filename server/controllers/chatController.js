const ChatMessage = require('../models/ChatMessage');

// Get chat messages for a document
const getChatMessages = async (req, res) => {
  try {
    const { documentId } = req.params;

    const messages = await ChatMessage.find({ document: documentId })
      .populate('sender', 'username email avatar')
      .sort({ createdAt: 1 });

    res.json({ messages });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create chat message
const createChatMessage = async (req, res) => {
  try {
    const { documentId } = req.params;
    const { content, type, fileUrl, fileName, fileType } = req.body;

    const message = new ChatMessage({
      document: documentId,
      sender: req.user._id,
      content,
      type: type || 'text',
      fileUrl,
      fileName,
      fileType
    });

    await message.save();
    await message.populate('sender', 'username email avatar');

    res.status(201).json({
      message: 'Message sent successfully',
      chatMessage: message
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getChatMessages,
  createChatMessage
};
