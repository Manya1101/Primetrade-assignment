# Backend Developer Intern – Project Assignment

This repository contains a **full-stack implementation** for the Backend Developer Intern assignment.

The project is intentionally split into **two independent applications**:
- `backend/` → REST API (Primary focus)
- `frontend/` → Basic UI to test and consume APIs

This structure mirrors real-world production systems where frontend and backend are independently deployable.

---

## 📁 Project Structure

```
backend-intern-assignment/
│
├── backend/        # Node.js + Express REST API
│   ├── src/
│   ├── swagger.yaml
│   └── README.md   # Backend setup & API documentation
│
├── frontend/       # React-based testing UI
│   ├── src/
│   └── README.md   # Frontend setup instructions
│
└── README.md       # (You are here)
```

---

## 🚀 Features Implemented

### Backend (Primary Focus)
- User registration & login
- Password hashing using bcrypt
- JWT authentication
- Role-based access ready (user/admin)
- CRUD APIs for tasks
- API versioning (`/api/v1`)
- Centralized error handling & middleware
- Swagger API documentation
- MongoDB schema using Mongoose
- Scalable, modular folder structure

### Frontend (Supportive)
- React-based UI
- User login flow
- JWT-protected dashboard
- CRUD interaction with backend APIs
- Success & error message handling

---

## 🔐 Security & Scalability Notes
- JWT-based stateless authentication
- Input validation-ready architecture
- Easy extension to Redis caching
- Docker & microservices friendly structure
- Suitable for horizontal scaling with load balancers

---

## 🛠️ Setup Instructions

### Backend Setup
Refer to:
📄 `backend/README.md`

### Frontend Setup
Refer to:
📄 `frontend/README.md`

---

## 📄 API Documentation
Swagger UI available at:
```
/api-docs
```

---

## ✅ Assignment Coverage
This project fulfills all requirements mentioned in the assignment:
- Secure backend APIs
- Role-based authentication
- CRUD functionality
- Frontend integration
- Documentation
- Scalability considerations

---

**Author:** Manya Aggarwal  
**Role:** Backend Developer Intern Applicant