import Calendar from '../components/Calendar'
import './Dashboard.css'

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your Collaborative Expense Calendar</p>
      </div>
      
      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Monthly Overview</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Expenses</h3>
              <p className="stat-value">$251.25</p>
              <p className="stat-label">This month</p>
            </div>
            <div className="stat-card">
              <h3>Collaborators</h3>
              <p className="stat-value">3</p>
              <p className="stat-label">Active members</p>
            </div>
            <div className="stat-card">
              <h3>Categories</h3>
              <p className="stat-value">4</p>
              <p className="stat-label">Expense types</p>
            </div>
          </div>
        </div>
        
        <div className="dashboard-section">
          <h2>Calendar View</h2>
          <Calendar />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
