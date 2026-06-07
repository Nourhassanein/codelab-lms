import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
function AdminLayout({ children }) {
  return (
    <div className="admin-layout">

      <AdminSidebar />

      <div className="admin-content">

        <AdminNavbar />

        <div className="admin-page">
          {children}
        </div>

      </div>

    </div>
  );
}

export default AdminLayout;