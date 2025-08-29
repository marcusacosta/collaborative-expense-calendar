# Collaborative Expense Calendar - Project Structure

This document outlines the complete project structure for the Collaborative Expense Calendar application.

## 🏗️ **Project Overview**

A full-stack web application for tracking and sharing expenses with collaborators through an intuitive calendar interface.

## 📁 **Directory Structure**

```
collaborative-expense-calendar/
├── backend/                          # Flask API server
│   ├── app/
│   │   ├── config/                   # Configuration files
│   │   │   ├── __init__.py
│   │   │   ├── config.py            # App configuration
│   │   │   └── database.py          # Database setup
│   │   ├── models/                   # Database models
│   │   │   ├── __init__.py          # Model imports & relationships
│   │   │   ├── user.py              # User model
│   │   │   ├── group.py             # Group model
│   │   │   ├── group_member.py      # Group membership model
│   │   │   ├── expense.py           # Expense model
│   │   │   └── expense_split.py     # Expense splitting model
│   │   ├── routes/                   # API endpoints
│   │   │   ├── __init__.py          # Route blueprint imports
│   │   │   ├── health.py            # Health check endpoint
│   │   │   ├── auth.py              # Authentication routes
│   │   │   ├── expenses.py          # Expense management routes
│   │   │   ├── groups.py            # Group management routes
│   │   │   └── settlements.py       # Settlement tracking routes
│   │   └── __init__.py              # Flask app factory
│   ├── migrations/                   # Database migrations
│   │   ├── env.py                   # Alembic environment
│   │   ├── script.py.mako           # Migration template
│   │   └── versions/                # Migration files
│   │       └── 001_initial_schema.py # Initial database schema
│   ├── tests/                        # Backend tests
│   │   ├── __init__.py
│   │   └── test_health.py           # Health endpoint tests
│   ├── app.py                        # Main application entry point
│   ├── Dockerfile                    # Backend container configuration
│   ├── requirements.txt              # Python dependencies
│   └── alembic.ini                  # Alembic configuration
│
├── frontend/                         # React application
│   ├── src/
│   │   ├── components/               # Reusable UI components
│   │   │   ├── Calendar.jsx         # Calendar view component
│   │   │   ├── Calendar.css
│   │   │   ├── Navbar.jsx           # Navigation component
│   │   │   ├── Navbar.css
│   │   │   ├── ExpenseForm.jsx      # Expense creation form
│   │   │   ├── ExpenseForm.css
│   │   │   ├── SettlementSummary.jsx # Settlement tracking
│   │   │   └── SettlementSummary.css
│   │   ├── pages/                    # Page components
│   │   │   ├── Dashboard.jsx        # Main dashboard
│   │   │   ├── Expenses.jsx         # Expense management
│   │   │   ├── Expenses.css
│   │   │   ├── Collaborators.jsx    # User management
│   │   │   ├── Collaborators.css
│   │   │   ├── Login.jsx            # Authentication
│   │   │   ├── Login.css
│   │   │   ├── Register.jsx         # User registration
│   │   │   └── Register.css
│   │   ├── utils/                    # Utility functions
│   │   │   └── api.js               # API client utilities
│   │   ├── App.jsx                   # Main app component
│   │   ├── App.css
│   │   ├── main.jsx                  # Application entry point
│   │   ├── index.css                 # Global styles
│   │   └── setupTests.js            # Jest test setup
│   ├── public/                       # Static assets
│   ├── Dockerfile                    # Frontend container config
│   ├── nginx.conf                    # Frontend nginx config
│   ├── package.json                  # Node.js dependencies
│   ├── jest.config.js               # Jest testing configuration
│   └── vite.config.js               # Vite build configuration
│
├── docs/                             # Documentation
├── .github/                          # GitHub configuration
│   └── workflows/                    # CI/CD pipelines
│       └── ci.yml                    # Automated testing & deployment
├── docker-compose.yml                # Multi-container orchestration
├── nginx.conf                        # Main nginx configuration
├── env.example                       # Environment variables template
├── PROJECT_STRUCTURE.md              # This file
└── README.md                         # Project overview
```

## 🗄️ **Database Schema**

### **Users Table**
- `id` (Primary Key)
- `email` (Unique)
- `username` (Unique)
- `full_name`
- `hashed_password`
- `is_active`
- `is_admin`
- `created_at`
- `updated_at`

### **Groups Table**
- `id` (Primary Key)
- `name`
- `description`
- `currency`
- `created_at`
- `updated_at`

### **Group Members Table**
- `id` (Primary Key)
- `user_id` (Foreign Key → Users)
- `group_id` (Foreign Key → Groups)
- `role` (member/admin/owner)
- `is_active`
- `joined_at`

### **Expenses Table**
- `id` (Primary Key)
- `description`
- `amount`
- `category`
- `date`
- `notes`
- `receipt_url`
- `payer_id` (Foreign Key → Users)
- `group_id` (Foreign Key → Groups)
- `created_at`
- `updated_at`

### **Expense Splits Table**
- `id` (Primary Key)
- `expense_id` (Foreign Key → Expenses)
- `user_id` (Foreign Key → Users)
- `amount`
- `status` (pending/paid/settled)
- `created_at`
- `updated_at`

## 🔌 **API Endpoints**

### **Authentication (`/api/auth`)**
- `POST /register` - User registration
- `POST /login` - User login
- `POST /logout` - User logout
- `POST /refresh` - Refresh JWT token
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile

### **Expenses (`/api/expenses`)**
- `GET /` - Get all expenses for a group
- `GET /<id>` - Get specific expense
- `POST /` - Create new expense
- `PUT /<id>` - Update expense
- `DELETE /<id>` - Delete expense
- `POST /<id>/split` - Split expense
- `GET /categories` - Get expense categories

### **Groups (`/api/groups`)**
- `GET /` - Get all groups for user
- `GET /<id>` - Get specific group
- `POST /` - Create new group
- `PUT /<id>` - Update group
- `DELETE /<id>` - Delete group
- `GET /<id>/members` - Get group members
- `POST /<id>/members` - Add member
- `DELETE /<id>/members/<user_id>` - Remove member

### **Settlements (`/api/settlements`)**
- `GET /<group_id>` - Get settlements for group
- `GET /<group_id>/summary` - Get settlement summary
- `POST /<id>/mark-paid` - Mark settlement as paid
- `POST /<group_id>/optimize` - Optimize settlements

## 🎨 **Frontend Components**

### **Core Components**
- **Calendar**: Monthly expense visualization
- **Navbar**: Navigation and user controls
- **ExpenseForm**: Create/edit expense modal
- **SettlementSummary**: Settlement tracking widget

### **Pages**
- **Dashboard**: Overview and quick actions
- **Expenses**: Expense management interface
- **Collaborators**: User and group management
- **Login/Register**: Authentication forms

## 🐳 **Docker Configuration**

### **Services**
- **Backend**: Flask API server (Port 5000)
- **Frontend**: React application (Port 3000)
- **PostgreSQL**: Database (Port 5432)
- **Redis**: Caching/sessions (Port 6379)
- **Nginx**: Reverse proxy (Port 80)

### **Volumes**
- `postgres_data`: Persistent database storage
- `redis_data`: Persistent cache storage

## 🚀 **Development Setup**

### **Prerequisites**
- Docker & Docker Compose
- Python 3.9+
- Node.js 18+

### **Quick Start**
```bash
# Clone repository
git clone <repo-url>
cd collaborative-expense-calendar

# Copy environment template
cp env.example .env

# Start all services
docker-compose up -d

# Access application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# Database: localhost:5432
```

## 🧪 **Testing**

### **Backend Tests**
```bash
cd backend
pytest
```

### **Frontend Tests**
```bash
cd frontend
npm test
```

### **All Tests (Docker)**
```bash
docker-compose exec backend pytest
docker-compose exec frontend npm test
```

## 📋 **Next Steps for Implementation**

1. **Authentication System**
   - Implement JWT token generation/validation
   - Add password hashing with bcrypt
   - Create protected route middleware

2. **Database Operations**
   - Implement CRUD operations for all models
   - Add data validation and error handling
   - Create database connection pooling

3. **Business Logic**
   - Expense splitting algorithms
   - Settlement calculation
   - Group permission management

4. **Frontend Integration**
   - Connect forms to real API endpoints
   - Implement state management (Zustand)
   - Add error handling and loading states

5. **Advanced Features**
   - Real-time updates with WebSockets
   - File upload for receipts
   - Email notifications
   - Export functionality

## 🔧 **Configuration Files**

- **`.env`**: Environment variables (create from `env.example`)
- **`docker-compose.yml`**: Service orchestration
- **`nginx.conf`**: Reverse proxy configuration
- **`alembic.ini`**: Database migration settings
- **`jest.config.js`**: Frontend testing configuration

## 📚 **Additional Resources**

- **Backend**: Flask documentation, SQLAlchemy ORM
- **Frontend**: React documentation, Vite build tool
- **Database**: PostgreSQL documentation, Alembic migrations
- **DevOps**: Docker documentation, GitHub Actions

---

This structure provides a solid foundation for building a collaborative expense calendar application. All the scaffolding is in place - you can now focus on implementing the business logic and connecting the components together.
