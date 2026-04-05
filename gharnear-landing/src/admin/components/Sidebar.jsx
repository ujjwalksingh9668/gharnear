import { Link, useLocation } from "react-router-dom"

function Sidebar(){

const location = useLocation()

const isActive = (path) => location.pathname === path

return(

<div className="sidebar">

<h2>📊 GharNear</h2>

<ul>

<li><Link to="/admin/dashboard" className={isActive("/admin/dashboard") ? "active" : ""}>📊 Dashboard</Link></li>

<li><Link to="/admin/owners" className={isActive("/admin/owners") ? "active" : ""}>👥 Owners/Brokers</Link></li>

<li><Link to="/admin/rooms" className={isActive("/admin/rooms") ? "active" : ""}>🏠 Rooms</Link></li>

<li><Link to="/admin/verifications" className={isActive("/admin/verifications") ? "active" : ""}>✓ Verifications</Link></li>

<li><Link to="/admin/payments" className={isActive("/admin/payments") ? "active" : ""}>💳 Payments</Link></li>

<li><Link to="/admin/settings" className={isActive("/admin/settings") ? "active" : ""}>⚙️ Settings</Link></li>

</ul>

</div>

)

}

export default Sidebar