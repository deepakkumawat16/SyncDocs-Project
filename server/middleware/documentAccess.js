const Document = require('../models/Document');

const checkDocumentAccess = (requiredRole = 'viewer') => {
  return async (req, res, next) => {
    try {
      const documentId = req.params.id || req.params.documentId;
      const userId = req.user._id;

      const document = await Document.findById(documentId);
      
      if (!document) {
        return res.status(404).json({ message: 'Document not found' });
      }

      // Check if user is the owner
      if (document.owner.toString() === userId.toString()) {
        req.document = document;
        req.userRole = 'owner';
        return next();
      }

      // Check if user is a collaborator
      const collaborator = document.collaborators.find(
        collab => collab.user.toString() === userId.toString()
      );

      if (!collaborator) {
        return res.status(403).json({ message: 'Access denied' });
      }

      // Check role hierarchy
      const roleHierarchy = { viewer: 1, editor: 2, owner: 3 };
      const userRoleLevel = roleHierarchy[collaborator.role];
      const requiredRoleLevel = roleHierarchy[requiredRole];

      if (userRoleLevel < requiredRoleLevel) {
        return res.status(403).json({ message: `Access denied. ${requiredRole} role required.` });
      }

      req.document = document;
      req.userRole = collaborator.role;
      next();
    } catch (error) {
      res.status(500).json({ message: 'Server error' });
    }
  };
};

module.exports = { checkDocumentAccess };
