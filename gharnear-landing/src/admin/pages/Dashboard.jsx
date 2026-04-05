import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const [activities] = useState([
    { id: 1, type: "verification", icon: "👤", title: "Owner Verification", entity: "Ramesh Gupta", date: "Oct 24, 2023", status: "pending" },
    { id: 2, type: "room", icon: "🏠", title: "New Room Added", entity: "Sunny Villa - 101", date: "Oct 24, 2023", status: "waitlist" },
    { id: 3, type: "student", icon: "👨‍🎓", title: "Student Signup", entity: "Anita Roy", date: "Oct 23, 2023", status: "verified" },
    { id: 4, type: "verification", icon: "👤", title: "Owner Verification", entity: "Suresh P.", date: "Oct 23, 2023", status: "verified" },
  ])

  const stats = [
    { label: "Total Owners", value: "124", icon: "👥", trend: "+12%", color: "blue" },
    { label: "Total Rooms", value: "450", icon: "🏠", trend: "+5%", color: "purple" },
    { label: "Total Students", value: "1,200", icon: "👨‍🎓", trend: "+24%", color: "orange" },
    { label: "Pending Verifications", value: "5", icon: "⏳", trend: "Review Now", color: "yellow" },
    { label: "Rooms to Approve", value: "12", icon: "✓", trend: "Approve Rooms", color: "cyan" },
  ]

  const getStatusClass = (status) => {
    switch(status) {
      case "pending": return "status-pending"
      case "verified": return "status-verified"
      case "waitlist": return "status-waitlist"
      default: return ""
    }
  }

  const getStatusLabel = (status) => {
    switch(status) {
      case "pending": return "Pending Review"
      case "verified": return "Verified"
      case "waitlist": return "Waitlist"
      default: return status
    }
  }

  const navigate = useNavigate()

  const handleAction = (activity) => {
    // decide navigation based on type or status
    if (activity.type === "verification") {
      navigate(`/admin/verifications/${activity.id}`)
    } else if (activity.type === "room") {
      navigate(`/admin/rooms/${activity.id}`)
    } else if (activity.type === "student") {
      navigate(`/admin/owners/${activity.id}`)
    } else {
      alert(`Clicked action for: ${activity.title}`)
    }
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back, Admin User</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className={`stat-card stat-${stat.color}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-trend">{stat.trend}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-section">
        <div className="section-title">
          <h2>Recent Activity</h2>
          <a href="#" className="view-all">View all activity →</a>
        </div>

        <div className="activity-table">
          <table>
            <thead>
              <tr>
                <th>Activity Type</th>
                <th>Entity / Name</th>
                <th>Date Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {activities.map(activity => (
                <tr key={activity.id}>
                  <td>
                    <span className="activity-icon">{activity.icon}</span>
                    {activity.title}
                  </td>
                  <td>{activity.entity}</td>
                  <td>{activity.date}</td>
                  <td><span className={`badge ${getStatusClass(activity.status)}`}>{getStatusLabel(activity.status)}</span></td>
                  <td>
                    <button
                      className="action-link"
                      onClick={() => handleAction(activity)}
                    >
                      {activity.status === "pending" ? "Review" : "View Profile"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <span>Showing 4 of 24 latest activities</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard