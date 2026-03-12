const Document = require('../models/Document');
const User = require('../models/User');

// Create new document
const createDocument = async (req, res) => {
  try {
    const { title, content } = req.body;

    const document = new Document({
      title,
      content: content || '',
      owner: req.user._id,
      lastEditedBy: req.user._id
    });

    await document.save();
    await document.populate('owner', 'username email avatar');

    res.status(201).json({
      message: 'Document created successfully',
      document
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user's documents
const getUserDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      $or: [
        { owner: req.user._id },
        { 'collaborators.user': req.user._id }
      ]
    })
    .populate('owner', 'username email avatar')
    .populate('collaborators.user', 'username email avatar')
    .populate('lastEditedBy', 'username email avatar')
    .sort({ updatedAt: -1 });

    res.json({ documents });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single document
const getDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id)
      .populate('owner', 'username email avatar')
      .populate('collaborators.user', 'username email avatar')
      .populate('lastEditedBy', 'username email avatar')
      .populate('activeUsers.user', 'username email avatar');

    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    res.json({ document });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update document
const updateDocument = async (req, res) => {
  try {
    const { title, content } = req.body;

    const document = await Document.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        lastEditedBy: req.user._id,
        lastEditedAt: new Date()
      },
      { new: true }
    )
    .populate('owner', 'username email avatar')
    .populate('collaborators.user', 'username email avatar')
    .populate('lastEditedBy', 'username email avatar');

    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    res.json({
      message: 'Document updated successfully',
      document
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete document
const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    res.json({ message: 'Document deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Share document with user
const shareDocument = async (req, res) => {
  try {
    const { email, role } = req.body;

    // Find user to share with
    const userToShare = await User.findOne({ email });
    if (!userToShare) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if user is already a collaborator
    const document = await Document.findById(req.params.id);
    const existingCollaborator = document.collaborators.find(
      collab => collab.user.toString() === userToShare._id.toString()
    );

    if (existingCollaborator) {
      // Update existing collaborator role
      existingCollaborator.role = role;
    } else {
      // Add new collaborator
      document.collaborators.push({
        user: userToShare._id,
        role
      });
    }

    await document.save();
    await document.populate('collaborators.user', 'username email avatar');

    res.json({
      message: 'Document shared successfully',
      document
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Remove collaborator
const removeCollaborator = async (req, res) => {
  try {
    const { userId } = req.params;

    const document = await Document.findById(req.params.id);
    document.collaborators = document.collaborators.filter(
      collab => collab.user.toString() !== userId
    );

    await document.save();

    res.json({
      message: 'Collaborator removed successfully',
      document
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createDocument,
  getUserDocuments,
  getDocument,
  updateDocument,
  deleteDocument,
  shareDocument,
  removeCollaborator
};
