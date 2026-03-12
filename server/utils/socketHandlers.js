const jwt = require('jsonwebtoken');
const Document = require('../models/Document');
const User = require('../models/User');
const ChatMessage = require('../models/ChatMessage');

const authenticateSocket = async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication error'));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return next(new Error('Authentication error'));
    }

    socket.userId = user._id;
    socket.user = user;
    next();
  } catch (error) {
    next(new Error('Authentication error'));
  }
};

const handleSocketConnection = (socket, io) => {
  // Join document room
  socket.on('join-document', async (documentId) => {
    try {
      // Verify user has access to document
      const document = await Document.findById(documentId);
      if (!document) {
        socket.emit('error', 'Document not found');
        return;
      }

      // Check if user is owner or collaborator
      const isOwner = document.owner.toString() === socket.userId.toString();
      const isCollaborator = document.collaborators.some(
        collab => collab.user.toString() === socket.userId.toString()
      );

      if (!isOwner && !isCollaborator) {
        socket.emit('error', 'Access denied');
        return;
      }

      // Join room
      socket.join(documentId);
      socket.currentDocument = documentId;

      // Add user to active users
      const existingActiveUser = document.activeUsers.find(
        user => user.user.toString() === socket.userId.toString()
      );

      if (!existingActiveUser) {
        document.activeUsers.push({
          user: socket.userId,
          socketId: socket.id,
          cursor: { index: 0, length: 0 }
        });
      } else {
        existingActiveUser.socketId = socket.id;
      }

      await document.save();
      await document.populate('activeUsers.user', 'username email avatar');

      // Notify others in the room
      socket.to(documentId).emit('user-joined', {
        user: socket.user,
        activeUsers: document.activeUsers
      });

      // Send current active users to the joining user
      socket.emit('active-users', document.activeUsers);

    } catch (error) {
      socket.emit('error', 'Failed to join document');
    }
  });

  // Handle document content changes
  socket.on('document-change', async (data) => {
    try {
      const { documentId, content, delta } = data;

      // Update document content
      const document = await Document.findById(documentId);
      if (!document) return;

      // Check user permissions
      const isOwner = document.owner.toString() === socket.userId.toString();
      const collaborator = document.collaborators.find(
        collab => collab.user.toString() === socket.userId.toString()
      );

      if (!isOwner && (!collaborator || collaborator.role !== 'editor')) {
        socket.emit('error', 'Edit permission denied');
        return;
      }

      document.content = content;
      document.lastEditedBy = socket.userId;
      document.lastEditedAt = new Date();
      await document.save();

      // Broadcast change to other users in the room
      socket.to(documentId).emit('document-updated', {
        content,
        delta,
        lastEditedBy: socket.user
      });

    } catch (error) {
      socket.emit('error', 'Failed to update document');
    }
  });

  // Handle cursor position
  socket.on('cursor-position', async (data) => {
    try {
      const { documentId, cursor } = data;

      const document = await Document.findById(documentId);
      if (!document) return;

      const activeUser = document.activeUsers.find(
        user => user.user.toString() === socket.userId.toString()
      );

      if (activeUser) {
        activeUser.cursor = cursor;
        await document.save();

        // Broadcast cursor position to other users
        socket.to(documentId).emit('cursor-updated', {
          userId: socket.userId,
          user: socket.user,
          cursor
        });
      }

    } catch (error) {
      console.error('Cursor update error:', error);
    }
  });

  // Handle chat messages
  socket.on('send-message', async (data) => {
    try {
      const { documentId, content, type, fileUrl, fileName, fileType } = data;

      // Create message
      const message = new ChatMessage({
        document: documentId,
        sender: socket.userId,
        content,
        type: type || 'text',
        fileUrl,
        fileName,
        fileType
      });

      await message.save();
      await message.populate('sender', 'username email avatar');

      // Broadcast message to all users in the room
      io.to(documentId).emit('new-message', message);

    } catch (error) {
      socket.emit('error', 'Failed to send message');
    }
  });

  // Handle typing indicators
  socket.on('typing-start', (documentId) => {
    socket.to(documentId).emit('user-typing', {
      userId: socket.userId,
      user: socket.user,
      isTyping: true
    });
  });

  socket.on('typing-stop', (documentId) => {
    socket.to(documentId).emit('user-typing', {
      userId: socket.userId,
      user: socket.user,
      isTyping: false
    });
  });

  // Handle disconnect
  socket.on('disconnect', async () => {
    try {
      if (socket.currentDocument) {
        const document = await Document.findById(socket.currentDocument);
        if (document) {
          // Remove user from active users
          document.activeUsers = document.activeUsers.filter(
            user => user.socketId !== socket.id
          );
          await document.save();

          // Notify others
          socket.to(socket.currentDocument).emit('user-left', {
            user: socket.user,
            activeUsers: document.activeUsers
          });
        }
      }

      // Update user online status
      await User.findByIdAndUpdate(socket.userId, {
        isOnline: false,
        lastSeen: new Date()
      });

    } catch (error) {
      console.error('Disconnect error:', error);
    }
  });
};

module.exports = {
  authenticateSocket,
  handleSocketConnection
};
