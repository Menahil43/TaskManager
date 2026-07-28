# TaskManager - Full-Stack Task Management Application

A complete full-stack task management application with secure authentication, built with **Node.js + Express + MongoDB** (backend) and **React + Vite** (frontend).

## 🚀 Features

### Authentication System
- ✅ User registration with secure password hashing (bcrypt)
- ✅ JWT-based authentication with token expiry
- ✅ Protected routes with auth middleware
- ✅ Client-side form validation
- ✅ Password strength indicator
- ✅ Persistent login sessions via localStorage

### Backend (REST API)
- ✅ Full CRUD operations: Create, Read, Update, Delete tasks
- ✅ User-scoped data (users only see their own tasks)
- ✅ MongoDB integration with Mongoose ODM
- ✅ Request validation with express-validator
- ✅ Meaningful HTTP status codes and JSON responses
- ✅ Centralized error handling middleware
- ✅ Clean architecture: controllers, routes, models, middleware
- ✅ Environment variable configuration

### Frontend (React + Vite)
- ✅ Responsive UI with modern design
- ✅ Axios for API communication with JWT interceptors
- ✅ Auth context provider for global state management
- ✅ Login and Registration pages
- ✅ Protected dashboard page
- ✅ Landing page with feature overview
- ✅ Responsive navbar with mobile hamburger menu
- ✅ Form to create and edit tasks
- ✅ List displaying all tasks with priority badges
- ✅ Delete with confirmation dialog
- ✅ Loading indicators and notifications

## 📂 Project Structure

```
task-manager/
├── server/                    # Backend
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js  # Auth logic (register/login/profile)
│   │   └── taskController.js  # CRUD logic
│   ├── middleware/
│   │   ├── auth.js            # JWT authentication middleware
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   ├── User.js            # User schema/model
│   │   └── Task.js            # Task schema/model
│   ├── routes/
│   │   ├── authRoutes.js      # Auth API routes
│   │   └── taskRoutes.js      # Task API routes + validation
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── server.js              # Entry point
├── client/                    # Frontend
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Notification.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskList.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   ├── api.js         # Task API service
│   │   │   └── authApi.js     # Auth API service
│   │   ├── styles/
│   │   │   ├── index.css      # Global styles
│   │   │   └── auth.css       # Auth-specific styles
│   │   ├── App.jsx            # Main app component with router
│   │   └── main.jsx           # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## 📚 API Documentation

### Base URL: `http://localhost:5000/api`

### Authentication Endpoints

| Method | Endpoint               | Access  | Description                  |
|--------|------------------------|---------|------------------------------|
| POST   | `/api/auth/register`   | Public  | Register a new user          |
| POST   | `/api/auth/login`      | Public  | Login and get JWT token      |
| GET    | `/api/auth/profile`    | Private | Get current user's profile   |

### Task Endpoints (all require authentication)

| Method | Endpoint            | Description         | HTTP Status Codes          |
|--------|---------------------|---------------------|----------------------------|
| GET    | `/api/tasks`        | Get all tasks       | 200                        |
| GET    | `/api/tasks/:id`    | Get single task     | 200, 400, 404              |
| POST   | `/api/tasks`        | Create new task     | 201, 400                   |
| PUT    | `/api/tasks/:id`    | Update task         | 200, 400, 404              |
| DELETE | `/api/tasks/:id`    | Delete task         | 200, 400, 404              |
| GET    | `/api/health`       | Health check        | 200                        |

## 🛠️ Setup & Installation

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (installed and running locally)
- **npm** (comes with Node.js)

### 1. Clone the repository
```bash
git clone https://github.com/Menahil43/TaskManager.git
cd TaskManager
```

### 2. Backend Setup
```bash
cd server
npm install
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

### 4. Configure Environment
Edit `server/.env` with your settings. Default values work for local development:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

## 🏃 Running the Application

### Start MongoDB
Ensure MongoDB is running locally on port 27017.

### Start Backend (Terminal 1)
```bash
cd server
npm run dev    # Development mode with nodemon
```
Server starts at: **http://localhost:5000**

### Start Frontend (Terminal 2)
```bash
cd client
npm run dev
```
Frontend starts at: **http://localhost:5173**

Open **http://localhost:5173** in your browser to use the application.

## 🔒 Security Features

- Passwords hashed with bcryptjs (12 salt rounds)
- JWT token with configurable expiration (7 days default)
- Input validation on both client and server
- Protected API routes via auth middleware
- Tasks scoped per user
- Graceful handling of expired/invalid tokens
- 401 auto-redirect to login page
- Strong password validation (uppercase, lowercase, number, special character)

## 📦 Tech Stack

- **Backend**: Node.js, Express.js, Mongoose, MongoDB, JWT, bcryptjs
- **Frontend**: React 18, Vite, React Router, Axios
- **Validation**: express-validator
- **Styling**: Pure CSS with custom properties

## 📄 License

MIT
