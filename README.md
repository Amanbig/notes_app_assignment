# Notes App - Full-Stack Application

A complete Notes App with CRUD operations and sharing functionality, built with Next.js frontend and FastAPI backend. Features a modern dark theme with excellent text visibility and accessibility.

## 🏗️ Project Bootstrap

This project was created using the `create-nextpy-app` npm CLI tool, which provides a complete full-stack setup with Next.js frontend and Python backend integration out of the box.

```bash
npm create nextpy-app@latest my-notes-app
```

The `create-nextpy-app` tool automatically sets up:
- Next.js frontend with TypeScript support
- Python FastAPI backend with virtual environment
- Integrated development scripts for both frontend and backend
- Proper project structure and configuration files
- Development workflow with hot reloading for both stacks

## ✨ Features

- 📝 **Create Notes**: Write and save your thoughts with rich text support
- ✏️ **Edit Notes**: Update your notes anytime with real-time feedback
- 🗑️ **Delete Notes**: Remove notes you no longer need (with confirmation)
- 🔗 **Share Notes**: Generate public links to share notes with others
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ⚡ **Real-time Updates**: Instant feedback on all operations
- 🌙 **Dark Theme**: Modern dark UI with high contrast for better readability
- 🔒 **Secure Architecture**: Backend URL not exposed to frontend
- 🎯 **Type Safety**: Full TypeScript support throughout the stack

## 🚀 Live Demo & Deployment

- **Frontend**: Ready for Vercel deployment
- **Backend**: Ready for Railway, Render, or Fly.io deployment

## 🚀 Quick Start

### Local Development

Run both frontend and backend with a single command:

```bash
npm run dev
```

This will start:
- **Frontend** on http://localhost:3000
- **Backend** on http://localhost:8000


## 📁 Project Structure

```
project/
├── package.json          # Root package.json with convenient scripts
├── frontend/             # NextJS application
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/      # NextJS API routes
│   │   │   └── page.tsx  # Main page
│   │   ├── components/   # React components
│   │   └── lib/          # Utility functions
│   └── package.json
└── backend/              # Python FastAPI application
    ├── app.py            # FastAPI server
    ├── requirements.txt  # Python dependencies
    ├── package.json      # Backend npm scripts
    └── venv/             # Python virtual environment
```

## 📜 Available Scripts

### Root Directory Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run both frontend and backend in development mode |
| `npm run frontend` | Run only the frontend |
| `npm run backend` | Run only the backend |
| `npm run build` | Build frontend for production |
| `npm run start` | Run both in production mode |
| `npm run install:all` | Install all dependencies (frontend + root) |

### Frontend Scripts (in `/frontend` directory)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

### Backend Scripts (in `/backend` directory)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend with hot reload |
| `npm run start` | Start backend in production mode |
| `npm run install` | Install Python dependencies |

## 🔧 Manual Setup

If you need to set up manually or troubleshoot:

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Activate virtual environment:
   ```bash
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start server:
   ```bash
   uvicorn app:app --reload
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## 🌐 API Routes

The project includes Next.js API routes that proxy requests to the FastAPI backend:

## 🔄 Data Flow & Architecture

```
React Components → Next.js API Routes → FastAPI Backend → Next.js API Routes → React Components
```

### API Routes Structure
```
/api/notes                    → GET, POST (list/create notes)
/api/notes/[id]              → GET, PUT, DELETE (note operations)
/api/notes/[id]/share        → POST (share note)
/api/notes/[id]/unshare      → POST (unshare note)
/api/shared/[token]          → GET (access shared note)
```

### Benefits of this Architecture
- **Security**: Backend URL not exposed to client
- **CORS**: No cross-origin issues
- **Caching**: Next.js can cache API responses
- **Error Handling**: Centralized error processing
- **Environment Flexibility**: Easy backend URL switching
- **Type Safety**: Full TypeScript support throughout

## 🛠️ Development Tips

1. **Environment Variables**: Configure backend URL in `frontend/.env.local`
2. **CORS**: Backend includes CORS configuration for frontend
3. **Hot Reload**: Both frontend and backend support hot reloading
4. **Error Handling**: Comprehensive error handling throughout the stack
5. **TypeScript**: Full TypeScript support (if selected during setup)

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**:
   - Frontend (3000): Change port with `npm run dev -- -p 3001`
   - Backend (8000): Change port in `backend/app.py` or use `--port 8001`

2. **Python Virtual Environment Issues**:
   - Recreate venv: `python -m venv venv`
   - Ensure Python is in PATH

3. **Package Installation Errors**:
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and reinstall

4. **CORS Errors**:
   - Check backend CORS configuration
   - Verify frontend URL in backend allowed origins

### Logs and Debugging

- **Frontend**: Check browser console and terminal
- **Backend**: Check terminal output where uvicorn is running
- **Network**: Use browser DevTools Network tab to inspect API calls

## 📦 Dependencies

### Frontend
- Next.js 15.5.2
- React 19.1.0
- Tailwind CSS 4
- TypeScript 5+

### Backend
- FastAPI (with standard extras)
- Uvicorn (ASGI server)
- Pydantic (data validation)
- Python 3.11+

### Development
- Concurrently (for running multiple processes)
- ESLint (code quality)
- Hot reload for both frontend and backend

## 🤝 Contributing

1. Make changes in respective directories (`frontend/` or `backend/`)
2. Test changes with `npm run dev`
3. Build for production with `npm run build`

## 📄 License

MIT License
