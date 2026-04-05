import { useState, useEffect } from "react"
import { useParams, useLocation } from "react-router-dom"

function Verifications() {
  const [verifications] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      role: "Broker",
      status: "Pending",
      submittedDate: "Oct 24, 2023",
      documents: ["ID Proof (Aadhar)", "Property Proof"],
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@example.com",
      role: "Owner",
      status: "Pending",
      submittedDate: "Oct 23, 2023",
      documents: ["ID Proof (Aadhar)", "Property Proof"],
    },
    {
      id: 3,
      name: "Amit Verma",
      email: "amit.v.really@example.com",
      role: "Broker",
      status: "Verified",
      submittedDate: "Oct 22, 2023",
      documents: ["ID Proof (Aadhar)", "Property Proof"],
    },
    {
      id: 4,
      name: "Sneha Gupta",
      email: "sneha.g@example.com",
      role: "Owner",
      status: "Rejected",
      submittedDate: "Oct 20, 2023",
      documents: ["ID Proof (Aadhar)"],
    },
    {
      id: 5,
      name: "Vikram Malhotra",
      email: "vikram.m@example.com",
      role: "Broker",
      status: "Pending",
      submittedDate: "Oct 19, 2023",
      documents: ["ID Proof (Aadhar)", "Property Proof"],
    },
  ])

  const [statusFilter, setStatusFilter] = useState("All Requests")
  const [selectedVerification, setSelectedVerification] = useState(null)

  const { id: paramId } = useParams()
  const location = useLocation()

  useEffect(() => {
    // if navigated with state or url param, open the corresponding item
    const targetId = location.state?.id || paramId
    if (targetId) {
      const found = verifications.find(v => String(v.id) === String(targetId))
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (found) setSelectedVerification(found)
    }
  }, [location, paramId, verifications])

  const getStatusClass = (status) => {
    switch(status) {
      case "Pending": return "status-pending"
      case "Verified": return "status-verified"
      case "Rejected": return "status-rejected"
      default: return ""
    }
  }

  const filteredVerifications = verifications.filter(v => {
    if (statusFilter === "All Requests") return true
    if (statusFilter === "Owners") return v.role === "Owner"
    if (statusFilter === "Brokers") return v.role === "Broker"
    if (statusFilter === "Pending") return v.status === "Pending"
    if (statusFilter === "Rejected") return v.status === "Rejected"
    return true
  })

  if (selectedVerification) {
    return (
      <div className="verification-detail-page">
        <div className="detail-header">
          <button className="back-btn" onClick={() => setSelectedVerification(null)}>← Back</button>
          <h1>Verification Request #{selectedVerification.id}8291</h1>
          <span className={`status-badge ${getStatusClass(selectedVerification.status)}`}>
            {selectedVerification.status.toUpperCase()}
          </span>
        </div>

        <div className="detail-content">
          <div className="detail-main">
            <div className="info-card">
              <h3>👤 Basic Information</h3>
              <div className="user-section">
                <div className="user-avatar large">RS</div>
                <div className="user-details">
                  <div className="user-name">{selectedVerification.name}</div>
                  <div className="user-meta">Account created 2 months ago</div>
                  <div className="user-badges">
                    <span className="badge">Landlord</span>
                    <span className="badge" style={{backgroundColor: "#10B981"}}>Email Verified</span>
                  </div>
                </div>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <div className="info-label">EMAIL ADDRESS</div>
                  <div className="info-value">{selectedVerification.email}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">PHONE NUMBER</div>
                  <div className="info-value">+91 98765 43210</div>
                </div>
                <div className="info-item">
                  <div className="info-label">PROPERTY ADDRESS</div>
                  <div className="info-value">12B, Green Park Extension, New Delhi, 110016</div>
                </div>
              </div>
            </div>

            <div className="info-card">
              <div className="documents-header">
                <h3>📄 Submitted Documents</h3>
                <a href="#" className="download-all">Download All</a>
              </div>

              <div className="documents-grid">
                <div className="document-item">
                  <div className="doc-preview" style={{backgroundColor: "#F4A17D"}}>🪪</div>
                  <div className="doc-name">ID Proof (Aadhar)</div>
                  <div className="doc-file">aadhar_front.jpg</div>
                  <a href="#" className="download-btn">⬇️</a>
                </div>
                <div className="document-item">
                  <div className="doc-preview" style={{backgroundColor: "#8BC34A"}}>📋</div>
                  <div className="doc-name">Property Proof</div>
                  <div className="doc-file">elec_bill_oct.pdf</div>
                  <a href="#" className="download-btn">⬇️</a>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-sidebar">
            <div className="action-card">
              <h3>Admin Actions</h3>
              <textarea placeholder="Add a note or reason for rejection..." className="action-textarea"></textarea>
              <div className="action-buttons">
                <button className="btn-approve">✓ Approve Verification</button>
                <button className="btn-secondary">↻ Re-upload</button>
                <button className="btn-reject">✕ Reject</button>
              </div>
              <div className="action-footer">
                <p>Actions are logged: admin_user_id: 482</p>
              </div>
            </div>

            <div className="policy-card">
              <span className="info-icon">ℹ️</span>
              <h4>Verification Policy</h4>
              <p>Ensure the address on the ID proof matches the property owner ship document exactly before approving.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page-content">
      <div className="page-header-section">
        <div>
          <h1>Verification Requests</h1>
          <p>Manage and review identity submissions from owners and brokers.</p>
        </div>
        <button className="export-btn">📥 Export</button>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Filter by name, email..." className="search-input" />
        </div>

        <select className="filter-select">
          <option>Sort by: Newest First</option>
          <option>Oldest First</option>
          <option>Name (A-Z)</option>
        </select>
      </div>

      <div className="status-tabs">
        <button className={`tab-btn ${statusFilter === "All Requests" ? "active" : ""}`} onClick={() => setStatusFilter("All Requests")}>All Requests</button>
        <button className={`tab-btn ${statusFilter === "Owners" ? "active" : ""}`} onClick={() => setStatusFilter("Owners")}>Owners</button>
        <button className={`tab-btn ${statusFilter === "Brokers" ? "active" : ""}`} onClick={() => setStatusFilter("Brokers")}>Brokers</button>
        <button className={`tab-btn ${statusFilter === "Pending" ? "active" : ""}`} onClick={() => setStatusFilter("Pending")}>Pending <span className="badge-count">12</span></button>
        <button className={`tab-btn ${statusFilter === "Rejected" ? "active" : ""}`} onClick={() => setStatusFilter("Rejected")}>Rejected</button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>NAME</th>
              <th>ROLE</th>
              <th>SUBMITTED ON</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredVerifications.map((verification) => (
              <tr key={verification.id}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar-small">RS</div>
                    <div>
                      <div className="user-name-small">{verification.name}</div>
                      <div className="user-email-small">{verification.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="role-indicator">
                    {verification.role === "Broker" ? "👔" : "🏠"} {verification.role}
                  </div>
                </td>
                <td>{verification.submittedDate}</td>
                <td><span className={`status-badge ${getStatusClass(verification.status)}`}>● {verification.status}</span></td>
                <td>
                  <button className="view-link" onClick={() => setSelectedVerification(verification)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination-section">
        <span className="pagination-info">Showing 1 to 5 of 12 results</span>
        <div className="pagination-buttons">
          <button className="pag-btn">Previous</button>
          <button className="pag-btn active">1</button>
          <button className="pag-btn">2</button>
          <button className="pag-btn">3</button>
          <button className="pag-btn">Next</button>
        </div>
      </div>
    </div>
  )
}

export default Verifications