# GigFlow – Smart Leads Dashboard

A full-stack Lead Management Dashboard built using the MERN Stack.

## Tech Stack

### Frontend
- React.js (Vite)
- TypeScript
- TailwindCSS

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose

---

# Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Password Hashing using bcrypt

## Leads Management
- Create Lead
- Update Lead
- Delete Lead
- View Leads List
- View Single Lead Details

## Advanced Filtering
- Filter by Status
- Filter by Source
- Search by Name or Email

## Pagination
- Backend Pagination
- 10 records per page

## UI Features
- Responsive Design
- Dark Mode
- Beautiful Dashboard UI
- Loading States
- Empty States
- Toast Notifications

---

# Folder Structure

```bash
gigflow-smart-leads-dashboard/
│
├── backend/
│
├── frontend/
│
└── README.md
```

---

# Backend Setup

## 1. Navigate to Backend

```bash
cd backend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Create .env File

Create:

```bash
.env
```

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## 4. Run Backend

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Frontend Setup

## 1. Navigate to Frontend

```bash
cd frontend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Run Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# API Documentation

## Auth Routes

### Register User

POST

```bash
/api/auth/register
```

Body:

```json
{
  "name": "Srishti",
  "email": "srishti@gmail.com",
  "password": "123456"
}
```

---

### Login User

POST

```bash
/api/auth/login
```

Body:

```json
{
  "email": "srishti@gmail.com",
  "password": "123456"
}
```

---

# Leads Routes

## Create Lead

POST

```bash
/api/leads
```

---

## Get All Leads

GET

```bash
/api/leads
```

Query Params:

```bash
?search=rahul
&status=Qualified
&source=Instagram
&page=1
```

---

## Get Single Lead

GET

```bash
/api/leads/:id
```

---

## Update Lead

PUT

```bash
/api/leads/:id
```

---

## Delete Lead

DELETE

```bash
/api/leads/:id
```

---

# Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend Port |
| MONGO_URI | MongoDB Atlas URI |
| JWT_SECRET | JWT Secret Key |

---

# Author

Paridhi Goel
