# Task Scheduler Application

A full-stack, production-ready Task Scheduler built using **FastAPI**, **React (Vite)**, **Tailwind CSS**, and **MongoDB Atlas**.

Designed with clean architecture, secure authentication, and modern UX — suitable for internship and entry-level hiring evaluation.

---

## 🚀 Features

### Authentication
- JWT-based authentication (15-minute expiry)
- Secure password hashing with bcrypt
- Protected routes
- User-isolated data access

### Task Management
- Create, edit, delete tasks
- Task priorities (low / medium / high)
- Task status (pending / completed)
- Due date tracking
- Automatic task classification:
  - Upcoming
  - Due Today
  - Overdue

### UX Enhancements
- Modern dashboard UI
- Task completion checkbox
- Priority & due-date visual indicators
- Toast notifications
- Dark mode (persisted)
- Responsive design

---

## 🧱 Tech Stack

### Backend
- FastAPI
- MongoDB Atlas (PyMongo)
- JWT (python-jose)
- bcrypt (passlib)

### Frontend
- React 18 (Vite)
- Tailwind CSS
- Axios
- React Context API
- react-hot-toast

---

## 🏗️ Architecture

