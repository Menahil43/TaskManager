# Authentication System - Implementation TODO

## Backend Tasks
- [x] 1. Add bcryptjs & jsonwebtoken to server/package.json
- [x] 2. Create server/models/User.js (User schema with bcrypt)
- [x] 3. Create server/middleware/auth.js (JWT verification middleware)
- [x] 4. Create server/controllers/authController.js (Register, Login, Profile)
- [x] 5. Create server/routes/authRoutes.js (Auth routes with validation)
- [x] 6. Update server/server.js (Mount auth routes, update CORS)
- [x] 7. Create server/.env (Add JWT_SECRET, JWT_EXPIRE)

## Frontend Tasks
- [x] 8. Update client/package.json (Add react-router-dom)
- [x] 9. Create client/src/services/authApi.js (Auth API service)
- [x] 10. Create client/src/context/AuthContext.jsx (Auth context provider)
- [x] 11. Create client/src/components/ProtectedRoute.jsx (Route guard)
- [x] 12. Create client/src/pages/Login.jsx (Login page)
- [x] 13. Create client/src/pages/Register.jsx (Register page)
- [x] 14. Create client/src/pages/Dashboard.jsx (Protected dashboard)
- [x] 15. Create client/src/components/Navbar.jsx (Navigation bar)
- [x] 16. Update client/src/App.jsx (React Router setup)
- [x] 17. Update client/src/main.jsx (Wrap with AuthProvider)
- [x] 18. Create client/src/styles/auth.css (Auth-specific styles)
- [x] 19. Update client/src/styles/index.css (Add navbar/auth global styles)
- [x] 20. Update client/index.html (Title)

## Task Model & Route Protection
- [x] 21. Update Task model with user reference
- [x] 22. Update taskController to filter by authenticated user
- [x] 23. Protect task routes with auth middleware

## Verification
- [x] 24. Server dependencies installed
- [x] 25. Client dependencies installed

