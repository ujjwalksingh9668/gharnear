/* eslint-disable */
import { useState, useEffect } from "react"
import { useNavigate, useLocation, useParams } from "react-router-dom"

function Rooms() {
  const [rooms] = useState([
    {
      id: 1,
      name: "Sunny Single Room",
      roomId: "#RN-492",
      owner: "Rajesh Kumar",
      ownerRole: "Broker",
      location: "Koramangala, Bangalore, 560034",
      price: 12000,
      status: "Pending",
      image: "🏠"
    },
    {
      id: 2,
      name: "2BHK Fully Furnished",
      roomId: "#RN-488",
      owner: "Anita Desai",
      ownerRole: "Owner",
      location: "Indiranagar, Bangalore, 560038",
      price: 25000,
      status: "Live",
      image: "🏠"
    },
    {
      id: 3,
      name: "Modern Studio Apt",
      roomId: "#RN-485",
      owner: "Vikram Singh",
      ownerRole: "Broker",
      location: "Whitefield, Bangalore, 560066",
      price: 18500,
      status: "Live",
      image: "🏠"
    },
    {
      id: 4,
      name: "Shared Room B2",
      roomId: "#RN-470",
      owner: "Suresh P.",
      ownerRole: "Owner",
      location: "BTM Layout, Bangalore, 560076",
      price: 6500,
      status: "Rejected",
      image: "🏠"
    },
    {
      id: 5,
      name: "PG for Men",
      roomId: "#RN-456",
      owner: "Amit Brothers",
      ownerRole: "Broker",
      location: "HSR Layout, Bangalore, 560102",
      price: 9000,
      status: "Disabled",
      image: "🏠"
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("All (120)")

  const navigate = useNavigate()
  const location = useLocation()
  const { id: paramId } = useParams()

  const [selectedRoom, setSelectedRoom] = useState(null)

  useEffect(() => {
    const targetId = location.state?.id || paramId
    if (targetId) {
      const found = rooms.find(r => String(r.id) === String(targetId))
      if (found) setSelectedRoom(found)
    }
  }, [location, paramId, rooms])

  const filteredRooms = rooms.filter(room =>
    room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    room.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    room.owner.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusClass = (status) => {
    switch(status) {
      case "Pending": return "status-pending"
      case "Live": return "status-live"
      case "Rejected": return "status-rejected"
      case "Disabled": return "status-disabled"
      default: return ""
    }
  }

  return (
    <div className="admin-page-content">
      <div className="page-header-section">
        <div>
          <h1>Rooms Management</h1>
          <p>Manage, approve, and oversee student rental listings.</p>
        </div>
        <button className="btn-primary">+ Add New Room</button>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by City, Area, or Room ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select className="filter-select">
            <option>All Owners</option>
            <option>Brokers</option>
            <option>Direct Owners</option>
          </select>

          <select className="filter-select">
            <option>Sort by: Newest First</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Recently Updated</option>
          </select>
        </div>
      </div>

      <div className="status-tabs">
        <button className={`tab-btn ${statusFilter === "All (120)" ? "active" : ""}`} onClick={() => setStatusFilter("All (120)")}>All (120)</button>
        <button className={`tab-btn ${statusFilter === "Pending" ? "active" : ""}`} onClick={() => setStatusFilter("Pending")}>Pending <span className="badge-count">4</span></button>
        <button className={`tab-btn ${statusFilter === "Live" ? "active" : ""}`} onClick={() => setStatusFilter("Live")}>Live (85)</button>
        <button className={`tab-btn ${statusFilter === "Rejected" ? "active" : ""}`} onClick={() => setStatusFilter("Rejected")}>Rejected (10)</button>
        <button className={`tab-btn ${statusFilter === "Disabled" ? "active" : ""}`} onClick={() => setStatusFilter("Disabled")}>Disabled (21)</button>
      </div>

      {selectedRoom ? (
        <div className="room-detail-view">
          <button className="back-btn" onClick={() => { setSelectedRoom(null); navigate('/admin/rooms') }}>&larr; Back</button>
          <h2>{selectedRoom.name}</h2>
          <p>Owner: {selectedRoom.owner}</p>
          <p>Location: {selectedRoom.location}</p>
          <p>Price: ₹{selectedRoom.price.toLocaleString()}</p>
          <p>Status: {selectedRoom.status}</p>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="data-table">
            <thead>
              <tr>
                <th>ROOM DETAILS</th>
                <th>OWNER</th>
                <th>LOCATION</th>
                <th>PRICE/MO</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredRooms.map((room) => (
                <tr key={room.id}>
                  <td>
                    <div className="room-info">
                      <div className="room-image">{room.image}</div>
                      <div className="room-details">
                        <div className="room-name">{room.name}</div>
                        <div className="room-id">ID: {room.roomId}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="owner-info-mini">
                      <div className="owner-name">{room.owner}</div>
                      <div className="owner-role">{room.ownerRole}</div>
                    </div>
                  </td>
                  <td className="location-cell">{room.location}</td>
                  <td><strong>₹{room.price.toLocaleString()}</strong></td>
                  <td><span className={`status-badge ${getStatusClass(room.status)}`}>{room.status}</span></td>
                  <td>
                    <div className="action-buttons-row">
                      <button
                        className="view-btn"
                        onClick={() => setSelectedRoom(room)}
                      >
                        View
                      </button>
                      <button
                        className="more-btn"
                        onClick={() => alert(`More options for ${room.name}`)}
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
          <span className="pagination-info">Showing 1 to 5 of 120 results</span>
          <div className="pagination-buttons">
            <button className="pag-btn">&lt;</button>
            <button className="pag-btn active">1</button>
            <button className="pag-btn">2</button>
            <button className="pag-btn">3</button>
            <span className="pag-dots">...</span>
            <button className="pag-btn">12</button>
            <button className="pag-btn">&gt;</button>
          </div>
        </div>
      </>
      )}
      </div>
    )
}

export default Rooms