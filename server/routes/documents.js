const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { checkDocumentAccess } = require('../middleware/documentAccess');
const {
  createDocument,
  getUserDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  shareDocument,
  removeCollaborator
} = require('../controllers/documentController');

// Create document
router.post('/', auth, createDocument);

// Get user's documents
router.get('/', auth, getUserDocuments);

// Get single document
router.get('/:id', auth, checkDocumentAccess('viewer'), getDocument);

// Update document
router.put('/:id', auth, checkDocumentAccess('editor'), updateDocument);

// Delete document
router.delete('/:id', auth, checkDocumentAccess('owner'), deleteDocument);

// Share document
router.post('/:id/share', auth, checkDocumentAccess('owner'), shareDocument);

// Remove collaborator
router.delete('/:id/collaborators/:userId', auth, checkDocumentAccess('owner'), removeCollaborator);

module.exports = router;
