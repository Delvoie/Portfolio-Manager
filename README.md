# Portfolio Manager

A progressive web application for managing projects and tasks, developed through three iterative assignments showcasing frontend and full-stack development skills.

## 📋 Project Overview

This repository contains three assignments that progressively build a task management application:

- **Assignment 1**: Basic task manager with local storage
- **Assignment 2**: Enhanced task manager with mock API integration
- **Assignment 3**: Full-stack application with MongoDB Atlas backend

## 🚀 Features

### Assignment 1
- ✅ Create, read, update, and delete tasks
- ✅ Local storage persistence
- ✅ Responsive Bootstrap UI
- ✅ Font Awesome icons
- ✅ Client-side validation

### Assignment 2
- ✅ All features from Assignment 1
- ✅ Mock REST API using json-server
- ✅ Asynchronous data operations
- ✅ Form validation with validator.js
- ✅ Modular JavaScript architecture

### Assignment 3
- ✅ Full-stack Node.js/Express backend
- ✅ MongoDB Atlas database integration
- ✅ Mongoose ODM for data modeling
- ✅ RESTful API with token authentication
- ✅ Environment variable configuration
- ✅ Frontend/backend separation

## 🛠️ Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5.3.6
- Font Awesome 6.7.2
- Vite 6.3.5 (build tool)
- UUID library for unique IDs
- Validator.js for form validation

### Backend (Assignment 3)
- Node.js
- Express 5.1.0
- MongoDB Atlas
- Mongoose 8.16.4
- dotenv for environment variables

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (for Assignment 3)

### Assignment 1

```powershell
cd Assignment1
npm install
npm start
```

The application will be available at `http://localhost:5173`

### Assignment 2

```powershell
cd Assignment2
npm install

# Terminal 1 - Start mock API server
npm run mock-api

# Terminal 2 - Start development server
npm start
```

- Mock API: `http://localhost:3000`
- Application: `http://localhost:5173`

### Assignment 3

```powershell
cd Assignment3
npm install

# Create .env file with your MongoDB credentials
# MONGO_USER=your_username
# MONGO_PASSWORD=your_password
# MONGO_DB=your_database
# MONGO_CLUSTER=your_cluster_url

npm start
```

The application will be available at `http://localhost:3000`

## 🗂️ Project Structure

```
Portfolio-Manager/
├── Assignment1/
│   ├── index.html
│   ├── package.json
│   ├── v.config.js
│   └── src/
│       ├── styles.css
│       └── js/
│           └── Script.js
│
├── Assignment2/
│   ├── db.json
│   ├── index.html
│   ├── package.json
│   ├── v.config.js
│   └── src/
│       ├── styles.css
│       └── js/
│           ├── api.js
│           ├── script.js
│           └── storage.js
│
└── Assignment3/
    ├── db.json
    ├── package.json
    ├── backend/
    │   ├── server.js
    │   └── models/
    │       └── project.js
    └── frontend/
        ├── index.html
        └── src/
            ├── styles.css
            └── js/
                ├── api.js
                ├── projects.js
                ├── script.js
                └── storage.js
```

## 🔧 Configuration

### Assignment 3 Environment Variables

Create a `.env` file in the Assignment3 directory:

```env
MONGO_USER=your_mongodb_username
MONGO_PASSWORD=your_mongodb_password
MONGO_DB=your_database_name
MONGO_CLUSTER=your_cluster_url
```

## 📝 API Documentation (Assignment 3)

### Authentication
All API endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer demo-token
```

### Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get a specific project
- `POST /api/projects` - Create a new project
- `PUT /api/projects/:id` - Update a project
- `DELETE /api/projects/:id` - Delete a project

## 🧪 Development

### Build Commands

**Assignment 1:**
- `npm start` - Start Vite development server

**Assignment 2:**
- `npm start` - Start Vite development server
- `npm run mock-api` - Start json-server mock API
- `npm run dev` - Alternative dev command
- `npm run build` - Build for production
- `npm run preview` - Preview production build

**Assignment 3:**
- `npm start` - Start Express server

## 📄 License

ISC

## 👤 Author

Lucas Delvoie

## 🔗 Repository

[GitHub Repository](https://github.com/Delvoie/Portfolio-Manager)

---
