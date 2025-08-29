import { useState } from 'react'
import './Calendar.css'

const Calendar = () => {
  const [currentDate] = useState(new Date())
  
  // Mock data for demonstration
  const mockExpenses = [
    { id: 1, date: '2024-01-15', amount: 45.50, description: 'Lunch with team', category: 'Food' },
    { id: 2, date: '2024-01-18', amount: 120.00, description: 'Office supplies', category: 'Office' },
    { id: 3, date: '2024-01-22', amount: 85.75, description: 'Client dinner', category: 'Food' },
  ]

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    return { daysInMonth, startingDay }
  }

  const getExpensesForDay = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return mockExpenses.filter(expense => expense.date === dateStr)
  }

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate)
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
      </div>
      
      <div className="calendar-grid">
        <div className="calendar-weekdays">
          <div>Sun</div>
          <div>Mon</div>
          <div>Tue</div>
          <div>Wed</div>
          <div>Thu</div>
          <div>Fri</div>
          <div>Sat</div>
        </div>
        
        <div className="calendar-days">
          {Array.from({ length: startingDay }, (_, i) => (
            <div key={`empty-${i}`} className="calendar-day empty"></div>
          ))}
          
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1
            const dayExpenses = getExpensesForDay(day)
            
            return (
              <div key={day} className="calendar-day">
                <span className="day-number">{day}</span>
                {dayExpenses.length > 0 && (
                  <div className="expense-indicators">
                    {dayExpenses.map(expense => (
                      <div key={expense.id} className="expense-indicator" title={`${expense.description}: $${expense.amount}`}>
                        💰
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
      
      <div className="calendar-legend">
        <div className="legend-item">
          <span className="legend-icon">💰</span>
          <span>Expense recorded</span>
        </div>
      </div>
    </div>
  )
}

export default Calendar
