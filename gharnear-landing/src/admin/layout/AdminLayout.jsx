import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import "../admin.css"

function AdminLayout({children}){

return(

<div className="admin-layout">

<Sidebar/>

<div className="admin-content">

<Navbar/>

<div>
{children}
</div>

</div>

</div>

)

}

export default AdminLayout