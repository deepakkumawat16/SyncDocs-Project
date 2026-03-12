const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { checkDocumentAccess } = require('../middleware/documentAccess');
const { generateDocumentSummary, generateDocumentInsights, improveWriting } = require('../utils/aiService');

// Generate document summary
router.post('/summary/:documentId', auth, checkDocumentAccess('viewer'), async (req, res) => {
  try {
    const result = await generateDocumentSummary(req.document.content);
    
    if (result.success) {
      res.json({
        summary: result.summary
      });
    } else {
      res.status(500).json({ message: result.error });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Generate document insights
router.post('/insights/:documentId', auth, checkDocumentAccess('viewer'), async (req, res) => {
  try {
    const result = await generateDocumentInsights(req.document.content);
    
    if (result.success) {
      res.json({
        insights: result.insights
      });
    } else {
      res.status(500).json({ message: result.error });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Improve writing
router.post('/improve/:documentId', auth, checkDocumentAccess('editor'), async (req, res) => {
  try {
    const { content } = req.body;
    const result = await improveWriting(content);
    
    if (result.success) {
      res.json({
        improvedContent: result.improvedContent
      });
    } else {
      res.status(500).json({ message: result.error });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
