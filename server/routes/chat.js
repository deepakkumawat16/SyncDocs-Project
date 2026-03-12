const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { checkDocumentAccess } = require('../middleware/documentAccess');
const {
  getChatMessages,
  createChatMessage
} = require('../controllers/chatController');

// Get chat messages for a document
router.get('/:documentId', auth, checkDocumentAccess('viewer'), getChatMessages);

// Create chat message
router.post('/:documentId', auth, checkDocumentAccess('editor'), createChatMessage);

module.exports = router;
