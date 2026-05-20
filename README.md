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

MONGO_URI=mongodb+srv://rathorerajdeep352_db_user:Rathore%4012@cluster0.m6xfuzy.mongodb.net/gigflow?retryWrites=true&w=majority

JWT_SECRET=gigflow_secret_key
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
# API Documentation

Base URL:

```bash
http://localhost:5000/api
```

---

# Authentication APIs

## 1. Register User

### Endpoint

```bash
POST /auth/register
```

### Request Body

```json
{
  "name": "Srishti",
  "email": "srishti@gmail.com",
  "password": "123456"
}
```

### Success Response

```json
{
  "success": true,
  "message": "User registered successfully"
}
```

---

## 2. Login User

### Endpoint

```bash
POST /auth/login
```

### Request Body

```json
{
  "email": "srishti@gmail.com",
  "password": "123456"
}
```

### Success Response

```json
{
  "success": true,
  "token": "jwt_token_here"
}
```

---

# Lead APIs

All Lead APIs require JWT Token.

Add token in headers:

```bash
Authorization: Bearer your_token
```

---

## 3. Create Lead

### Endpoint

```bash
POST /leads
```

### Request Body

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "status": "Qualified",
  "source": "Instagram"
}
```

### Success Response

```json
{
  "success": true,
  "lead": {
    "_id": "lead_id",
    "name": "Rahul Sharma",
    "email": "rahul@gmail.com",
    "status": "Qualified",
    "source": "Instagram"
  }
}
```

---

## 4. Get All Leads

### Endpoint

```bash
GET /leads
```

### Query Parameters

| Parameter | Description |
|---|---|
| search | Search by name/email |
| status | Filter by status |
| source | Filter by source |
| page | Pagination page number |

### Example

```bash
GET /leads?search=rahul&status=Qualified&source=Instagram&page=1
```

### Success Response

```json
{
  "success": true,
  "total": 5,
  "currentPage": 1,
  "totalPages": 1,
  "data": []
}
```

---

## 5. Get Single Lead

### Endpoint

```bash
GET /leads/:id
```

### Success Response

```json
{
  "success": true,
  "lead": {
    "_id": "lead_id",
    "name": "Rahul Sharma",
    "email": "rahul@gmail.com",
    "status": "Qualified",
    "source": "Instagram"
  }
}
```

---

## 6. Update Lead

### Endpoint

```bash
PUT /leads/:id
```

### Request Body

```json
{
  "name": "Updated Name",
  "email": "updated@gmail.com",
  "status": "Contacted",
  "source": "Website"
}
```

### Success Response

```json
{
  "success": true,
  "lead": {
    "_id": "lead_id",
    "name": "Updated Name"
  }
}
```

---

## 7. Delete Lead

### Endpoint

```bash
DELETE /leads/:id
```

### Success Response

```json
{
  "success": true,
  "message": "Lead deleted"
}
```

---

# Status Options

```bash
New
Contacted
Qualified
Lost
```

---

# Source Options

```bash
Website
Instagram
Referral
```

---

# Pagination

- Backend pagination implemented
- 10 records per page

Example:

```bash
GET /leads?page=2
```

---

# Authentication Flow

1. Register User
2. Login User
3. Receive JWT Token
4. Add Token in Authorization Header
5. Access Protected Routes
   
# Author

Paridhi Goel
