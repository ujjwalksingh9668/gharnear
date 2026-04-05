import { useState, useEffect } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"

function Owners() {
  const [owners] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@gmail.com",
      phone: "+91 98765 43210",
      role: "Broker",
      status: "Verified",
      properties: 12,
      avatar: "RS",
      avatarBg: "#4F46E5"
    },
    {
      id: 2,
      name: "Anita Singh",
      email: "anita.singh@outlook.com",
      phone: "+91 99887 76655",
      role: "Owner",
      status: "Pending",
      properties: 2,
      avatar: "AS",
      avatarBg: "#A855F7"
    },
    {
      id: 3,
      name: "Vikram Malhotra",
      email: "vikram.m@gharnear.in",
      phone: "+91 88776 65544",
      role: "Broker",
      status: "Disabled",
      properties: 0,
      avatar: "VK",
      avatarBg: "#06B6D4"
    },
    {
      id: 4,
      name: "Priya Deshmukh",
      email: "priya@domain.com",
      phone: "+91 76543 21098",
      role: "Owner",
      status: "Verified",
      properties: 5,
      avatar: "PD",
      avatarBg: "#EC4899"
    },
    {
      id: 5,
      name: "Rohan Mehta",
      email: "rohan@example.com",
      phone: "+91 65432 10987",
      role: "Owner",
      status: "Verified",
      properties: 1,
      avatar: "RM",
      avatarBg: "#F59E0B"
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")

  const navigate = useNavigate()
  const location = useLocation()
  const { id: paramId } = useParams()

  const [selectedOwner, setSelectedOwner] = useState(null)

  useEffect(() => {
    const targetId = location.state?.id || paramId
    if (targetId) {
      const found = owners.find(o => String(o.id) === String(targetId))
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (found) setSelectedOwner(found)
    }
  }, [location, paramId, owners])

  const filteredOwners = owners.filter(owner => {
    const matchesSearch = owner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         owner.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         owner.phone.includes(searchTerm)
    const matchesRole = roleFilter === "All" || owner.role === roleFilter
    const matchesStatus = statusFilter === "All" || owner.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case "Verified": return "badge-verified"
      case "Pending": return "badge-pending"
      case "Disabled": return "badge-disabled"
      default: return ""
    }
  }

  // if an owner has been selected through navigation, show simple detail view
  if (selectedOwner) {
    return (
      <div className="owner-detail-view">
        <button className="back-btn" onClick={() => { setSelectedOwner(null); navigate('/admin/owners') }}>&larr; Back</button>
        <h2>{selectedOwner.name}</h2>
        <p>Email: {selectedOwner.email}</p>
        <p>Phone: {selectedOwner.phone}</p>
        <p>Role: {selectedOwner.role}</p>
        <p>Status: {selectedOwner.status}</p>
        <p>Properties: {selectedOwner.properties}</p>
      </div>
    )
  }

  return (
    <div className="admin-page-content">
      <div className="page-header-section">
        <div>
          <h1>Owners & Brokers Directory</h1>
          <p>Manage verified partners and track their property listings.</p>
        </div>
        <button className="btn-primary">+ Add New Owner/Broker</button>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, phone or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="filter-select">
            <option>Role: All</option>
            <option>Owner</option>
            <option>Broker</option>
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="filter-select">
            <option>Status: All</option>
            <option>Verified</option>
            <option>Pending</option>
            <option>Disabled</option>
          </select>

          <button className="filter-icon">⚙️</button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>NAME & EMAIL</th>
              <th>PHONE</th>
              <th>ROLE</th>
              <th>STATUS</th>
              <th>PROPERTIES</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredOwners.map((owner) => (
              <tr key={owner.id}>
                <td><input type="checkbox" /></td>
                <td>
                  <div className="owner-info">
                    <div className="avatar" style={{ backgroundColor: owner.avatarBg }}>
                      {owner.avatar}
                    </div>
                    <div className="info-text">
                      <div className="owner-name">{owner.name}</div>
                      <div className="owner-email">{owner.email}</div>
                    </div>
                  </div>
                </td>
                <td>{owner.phone}</td>
                <td><span className="role-badge">{owner.role}</span></td>
                <td><span className={`status-badge ${getStatusBadgeClass(owner.status)}`}>{owner.status}</span></td>
                <td><strong>{owner.properties} Units</strong></td>
                <td>
                  <div className="action-buttons-row">
                    <button
                      className="icon-btn"
                      title="View"
                      onClick={() => setSelectedOwner(owner)}
                    >
                      👁️
                    </button>
                    <button
                      className="icon-btn"
                      title="Edit"
                      onClick={() => alert(`Edit owner ${owner.name}`)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn"
                      title="More"
                      onClick={() => alert(`More options for ${owner.name}`)}
                    >
                      ⋯
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination-section">
        <span className="pagination-info">Showing {Math.min(5, filteredOwners.length)} to {Math.min(5, filteredOwners.length)} of {filteredOwners.length} results</span>
        <div className="pagination-buttons">
          <button className="pag-btn">&lt;</button>
          <button className="pag-btn active">1</button>
          <button className="pag-btn">2</button>
          <button className="pag-btn">3</button>
          <button className="pag-btn">&gt;</button>
        </div>
      </div>
    </div>
  )
}

export default Owners