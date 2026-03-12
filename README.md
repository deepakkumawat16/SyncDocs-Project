# SyncDoc - AI-Powered Collaborative Workspace

A real-time collaborative document editing platform similar to Google Docs and Notion, built with React.js, Node.js, and MongoDB.

## Features

### 🚀 Core Features
- **Real-time Collaborative Editing**: Multiple users can edit documents simultaneously
- **Role-Based Access Control (RBAC)**: Owner, Editor, and Viewer permissions
- **Live Chat**: Real-time messaging within documents
- **File Sharing**: Upload and share files in chat
- **AI-Powered Insights**: Google Gemini integration for document summaries and insights
- **Presence Indicators**: See who's currently viewing/editing the document
- **Rich Text Editor**: Full-featured text editor with formatting options

### 🛡️ Security & Permissions
- **Owner**: Full control - can delete, manage permissions, edit
- **Editor**: Can edit text, send messages, upload files
- **Viewer**: Read-only access to documents and chat

### 🤖 AI Features
- **Document Summary**: AI-generated summaries of document content
- **Smart Insights**: Actionable insights and suggestions
- **Writing Improvement**: AI-assisted writing enhancement

## Tech Stack

### Frontend
- **React.js** with TypeScript
- **Material-UI (MUI)** for UI components
- **React Router** for navigation
- **Socket.io Client** for real-time communication
- **React Quill** for rich text editing
- **Axios** for API communication

### Backend
- **Node.js** with Express
- **Socket.io** for real-time features
- **MongoDB** with Mongoose for database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer + Cloudinary** for file uploads
- **Google Gemini API** for AI features

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Google Gemini API key
- Cloudinary account (for file uploads)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd syncdoc
```

### 2. Backend Setup

#### Navigate to server directory
```bash
cd server
```

#### Install dependencies
```bash
npm install
```

#### Environment Variables
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/syncdoc
JWT_SECRET=your_jwt_secret_key_here_change_in_production
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
GEMINI_API_KEY=your_gemini_api_key_here
```

#### Start the server
```bash
npm run dev
```

### 3. Frontend Setup

#### Navigate to client directory
```bash
cd ../client
```

#### Install dependencies
```bash
npm install --legacy-peer-deps
```

#### Environment Variables
Create a `.env` file in the `client` directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SERVER_URL=http://localhost:5000
```

#### Start the frontend
```bash
npm start
```

### 4. Database Setup
Make sure MongoDB is running on your system or update the `MONGODB_URI` in the server `.env` file to point to your MongoDB instance.

## Usage

### 1. Registration & Login
- Create an account with username, email, and password
- Login to access your dashboard

### 2. Document Management
- Create new documents from the dashboard
- View all your documents (owned and shared)
- Share documents with other users via email
- Set permissions (Editor/Viewer) for shared users

### 3. Collaborative Editing
- Open any document to start editing
- See real-time changes from other users
- View active users and their presence
- Use the rich text editor for formatting

### 4. Chat & Communication
- Use the chat sidebar to communicate with collaborators
- Upload and share files
- See message history

### 5. AI Features
- Click the menu button to access AI features
- Generate document summaries
- Get AI insights and suggestions
- Improve writing with AI assistance

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Documents
- `GET /api/documents` - Get user documents
- `POST /api/documents` - Create document
- `GET /api/documents/:id` - Get single document
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document
- `POST /api/documents/:id/share` - Share document

### Chat
- `GET /api/chat/:documentId` - Get chat messages
- `POST /api/chat/:documentId` - Send message

### AI
- `POST /api/ai/summary/:documentId` - Get AI summary
- `POST /api/ai/insights/:documentId` - Get AI insights
- `POST /api/ai/improve/:documentId` - Improve writing

## Socket Events

### Client to Server
- `join-document` - Join a document room
- `document-change` - Send document changes
- `send-message` - Send chat message
- `cursor-position` - Update cursor position

### Server to Client
- `document-updated` - Document content updated
- `new-message` - New chat message
- `user-joined` - User joined document
- `user-left` - User left document
- `active-users` - Updated active users list

## Project Structure

```
syncdoc/
├── server/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── utils/          # Utility functions
│   └── index.js        # Server entry point
├── client/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Page components
│   │   ├── services/    # API and socket services
│   │   ├── types/       # TypeScript types
│   │   └── utils/       # Utility functions
│   └── public/
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
