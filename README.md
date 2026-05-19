# Smart Leads Dashboard

A full-stack MERN Lead Management Dashboard built using React, TypeScript, Node.js, Express, MongoDB Atlas, and TailwindCSS.

---

# Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Role-Based Access Control

## Lead Management
- Create Lead
- Update Lead
- Delete Lead
- View Leads

## Search & Filters
- Search by Name/Email
- Filter by Status
- Filter by Source
- Debounced Search
- Sort by Latest/Oldest

## Pagination
- 10 records per page
- Previous/Next navigation

## Additional Features
- CSV Export
- Responsive UI
- Dark Mode
- Loading States
- Empty States

---

# Tech Stack

## Frontend
- React.js
- TypeScript
- TailwindCSS
- React Router DOM
- Axios

## Backend
- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt

---

# Folder Structure

frontend/
backend/

---

# Setup Instructions

## Clone Repository

git clone <repository-url>

---

# Backend Setup

cd backend

npm install

Create `.env` file:

PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret

Run backend:

npm run dev

---

# Frontend Setup

cd frontend

npm install

Run frontend:

npm start

---

# API Endpoints

## Authentication

POST /api/auth/register

POST /api/auth/login

---

## Leads

GET /api/leads

POST /api/leads

PUT /api/leads/:id

DELETE /api/leads/:id

---

# Roles

## Admin
- Create Leads
- Update Leads
- Delete Leads

## Sales User
- View Leads Only

# Docker Setup

Run project using Docker:

docker-compose up --build
---

# Author

Diya Garg