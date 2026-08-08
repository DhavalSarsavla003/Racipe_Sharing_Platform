# Recipe Sharing Platform

A full-stack web application built using Node.js, Express.js, MongoDB, React, and Bootstrap 5. It allows registered users to share, discover, and manage their favorite recipes with real-time search, category filtering, and image upload capabilities.

---

## Tech Stack

### Frontend
- **Framework**: React.js (Vite)
- **Styling**: Bootstrap 5 & Bootstrap Icons
- **Routing**: React Router DOM
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB & Mongoose ORM
- **Authentication**: JWT (JSON Web Tokens) & BcryptJS
- **File Uploads**: Multer

---

## Features

- **User Authentication**: Secure user registration and login with encrypted passwords and JWT token authentication.
- **Route Guarding**: Protected routes ensuring that unauthenticated users are directed to the login page.
- **Recipe Management**: Authenticated users can create, view, edit, and delete their own recipes.
- **Search & Filter**: Search recipes by title or ingredients and filter by categories (Main Courses, Desserts, Breakfast, Lunch, Dinner, etc.).
- **Responsive Design**: Clean and responsive Bootstrap user interface suitable for all screen sizes.

---

## Project Structure

```text
Recipe Task Dhaval/
├── BACKEND/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── uploads/
│   ├── index.js
│   └── package.json
│
└── FRONTEND/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### 1. Backend Setup

```bash
cd BACKEND
npm install
node index.js
```

The backend server runs on `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd FRONTEND
npm install
npm run dev
```

The frontend application runs on `http://localhost:5174` (or `http://localhost:5173`).

---

## API Endpoints

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/users/register` | Register a new user | No |
| `POST` | `/api/users/login` | Log in user | No |
| `GET` | `/api/users/profile` | Get logged-in user profile | Yes |
| `PUT` | `/api/users/profile` | Update user profile | Yes |
| `GET` | `/api/recipes` | Get all recipes (with search & filter) | Yes |
| `GET` | `/api/recipes/:id` | Get single recipe details | Yes |
| `POST` | `/api/recipes` | Create a new recipe | Yes |
| `PUT` | `/api/recipes/:id` | Update an existing recipe | Yes |
| `DELETE` | `/api/recipes/:id` | Delete a recipe | Yes |
| `GET` | `/api/recipes/my-recipes` | Get recipes created by current user | Yes |
