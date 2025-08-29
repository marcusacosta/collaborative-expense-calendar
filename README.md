# Collaborative Expense Calendar

A full-stack web application for tracking and sharing expenses with collaborators. Plan, organize, and manage shared expenses through an intuitive calendar interface.

## 🚀 Live Demo

**[Live Demo](https://your-app.vercel.app)** *(Coming Soon)*

## 🛠️ Tech Stack

### Backend
- **Flask** - Python web framework
- **PostgreSQL** - Relational database
- **SQLAlchemy** - ORM for database operations
- **Alembic** - Database migration tool
- **Pytest** - Testing framework

### Frontend
- **React** - JavaScript UI library
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Jest** - Testing framework

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **GitHub Actions** - CI/CD pipeline

## 📁 Project Structure

```
collaborative-expense-calendar/
├── backend/                 # Flask API server
├── frontend/               # React application
├── docs/                   # Documentation and screenshots
├── .github/workflows/      # CI/CD workflows
├── docker-compose.yml      # Local development setup
└── .env.example           # Environment variables template
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Docker & Docker Compose
- PostgreSQL (if running locally)

### Option 1: Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd collaborative-expense-calendar
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start all services**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Database: localhost:5432

### Option 2: Local Development

1. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   flask run
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Database Setup**
   ```bash
   # Start PostgreSQL locally or use Docker
   docker run -d --name postgres -e POSTGRES_PASSWORD=password -p 5432:5432 postgres:13
   
   # Run migrations
   cd backend
   alembic upgrade head
   ```

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

### All Tests (Docker)
```bash
docker-compose exec backend pytest
docker-compose exec frontend npm test
```

## 🚀 Deployment

### Frontend (Vercel)
- Connect your GitHub repository to Vercel
- Set build command: `npm run build`
- Set output directory: `dist`
- Deploy automatically on push to main branch

### Backend (Render/Heroku)
- Connect your GitHub repository
- Set environment variables from `.env`
- Set build command: `pip install -r requirements.txt`
- Set start command: `gunicorn app:app`

### Database
- Use managed PostgreSQL service (e.g., Supabase, Railway, or Render)
- Update `DATABASE_URL` in environment variables

## 📚 API Documentation

### Health Check
```
GET /api/health
Response: { "status": "ok" }
```

*More endpoints coming soon as features are developed*

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔮 Roadmap

- [ ] User authentication and authorization
- [ ] Expense creation and management
- [ ] Calendar view with expense visualization
- [ ] Collaborator invitation system
- [ ] Expense splitting and settlement
- [ ] Notifications and reminders
- [ ] Mobile responsive design
- [ ] Export and reporting features

---

**Built with ❤️ by [Your Name]**
