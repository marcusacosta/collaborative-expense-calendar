import { useState } from 'react'
import ExpenseForm from '../components/ExpenseForm'
import SettlementSummary from '../components/SettlementSummary'
import './Expenses.css'

const Expenses = () => {
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  
  // Mock data for demonstration
  const mockExpenses = [
    { id: 1, date: '2024-01-15', amount: 45.50, description: 'Lunch with team', category: 'Food', collaborator: 'John Doe' },
    { id: 2, date: '2024-01-18', amount: 120.00, description: 'Office supplies', category: 'Office', collaborator: 'Jane Smith' },
    { id: 3, date: '2024-01-22', amount: 85.75, description: 'Client dinner', category: 'Food', collaborator: 'Mike Johnson' },
    { id: 4, date: '2024-01-25', amount: 65.00, description: 'Transportation', category: 'Travel', collaborator: 'Sarah Wilson' },
  ]

  const categories = ['All', 'Food', 'Office', 'Travel', 'Entertainment']

  const handleAddExpense = (expenseData) => {
    // TODO: Implement expense creation logic
    console.log('New expense:', expenseData)
    setShowExpenseForm(false)
  }

  const handleCancelExpense = () => {
    setShowExpenseForm(false)
  }

  return (
    <div className="expenses-page">
      <div className="expenses-header">
        <h1>Expenses</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowExpenseForm(true)}
        >
          Add New Expense
        </button>
      </div>
      
      <div className="expenses-content">
        <div className="expenses-main">
          <div className="expenses-filters">
            <select className="filter-select">
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <input 
              type="text" 
              placeholder="Search expenses..." 
              className="search-input"
            />
          </div>
          
          <div className="expenses-list">
            {mockExpenses.map(expense => (
              <div key={expense.id} className="expense-card">
                <div className="expense-header">
                  <span className="expense-category">{expense.category}</span>
                  <span className="expense-date">{expense.date}</span>
                </div>
                <div className="expense-content">
                  <h3 className="expense-description">{expense.description}</h3>
                  <p className="expense-collaborator">Added by: {expense.collaborator}</p>
                </div>
                <div className="expense-amount">
                  ${expense.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="expenses-sidebar">
          <SettlementSummary />
        </div>
      </div>
      
      {showExpenseForm && (
        <ExpenseForm 
          onSubmit={handleAddExpense}
          onCancel={handleCancelExpense}
        />
      )}
    </div>
  )
}

export default Expenses
