import './SettlementSummary.css'

const SettlementSummary = ({ settlements }) => {
  // TODO: Implement settlement calculation logic
  const mockSettlements = [
    { id: 1, from: 'John Doe', to: 'Jane Smith', amount: 25.50, status: 'pending' },
    { id: 2, from: 'Mike Johnson', to: 'John Doe', amount: 15.75, status: 'pending' },
    { id: 3, from: 'Sarah Wilson', to: 'Jane Smith', amount: 32.00, status: 'paid' },
  ]

  const displaySettlements = settlements || mockSettlements

  return (
    <div className="settlement-summary">
      <div className="summary-header">
        <h3>Settlement Summary</h3>
        <span className="total-amount">Total: $73.25</span>
      </div>
      
      <div className="settlements-list">
        {displaySettlements.map(settlement => (
          <div key={settlement.id} className={`settlement-item ${settlement.status}`}>
            <div className="settlement-info">
              <div className="settlement-direction">
                <span className="from">{settlement.from}</span>
                <span className="arrow">→</span>
                <span className="to">{settlement.to}</span>
              </div>
              <div className="settlement-amount">
                ${settlement.amount}
              </div>
            </div>
            <div className="settlement-status">
              <span className={`status-badge ${settlement.status}`}>
                {settlement.status}
              </span>
              {settlement.status === 'pending' && (
                <button className="btn btn-sm btn-primary">
                  Mark Paid
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="summary-actions">
        <button className="btn btn-secondary">Optimize Settlements</button>
        <button className="btn btn-primary">Export Summary</button>
      </div>
    </div>
  )
}

export default SettlementSummary
