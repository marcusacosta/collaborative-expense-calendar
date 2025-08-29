import './Collaborators.css'

const Collaborators = () => {
  // Mock data for demonstration
  const mockCollaborators = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', joinedDate: '2024-01-01' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Member', status: 'Active', joinedDate: '2024-01-05' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Member', status: 'Active', joinedDate: '2024-01-10' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'Member', status: 'Pending', joinedDate: '2024-01-15' },
  ]

  return (
    <div className="collaborators">
      <div className="collaborators-header">
        <h1>Collaborators</h1>
        <button className="btn btn-primary">Invite New Member</button>
      </div>
      
      <div className="collaborators-list">
        {mockCollaborators.map(collaborator => (
          <div key={collaborator.id} className="collaborator-card">
            <div className="collaborator-avatar">
              {collaborator.name.charAt(0)}
            </div>
            <div className="collaborator-info">
              <h3 className="collaborator-name">{collaborator.name}</h3>
              <p className="collaborator-email">{collaborator.email}</p>
              <p className="collaborator-joined">Joined: {collaborator.joinedDate}</p>
            </div>
            <div className="collaborator-status">
              <span className={`status-badge ${collaborator.status.toLowerCase()}`}>
                {collaborator.status}
              </span>
              <span className="role-badge">{collaborator.role}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="invite-section">
        <h2>Invite New Collaborator</h2>
        <form className="invite-form">
          <input 
            type="email" 
            placeholder="Enter email address" 
            className="invite-input"
          />
          <select className="role-select">
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" className="btn btn-secondary">Send Invitation</button>
        </form>
      </div>
    </div>
  )
}

export default Collaborators
