import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function AdminSidebar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const menu = [
    {
      name: "Dashboard",
      path: "/admin"
    },
    {
      name: "Courses",
      path: "/admin/courses"
    },
    {
      name: "Students",
      path: "/admin/students"
    },
    {
      name: "Enrollments",
      path: "/admin/enrollments"
    },
    {
      name: "Materials",
      path: "/admin/materials"
    }
  ];

  return (
    <>
      <style>{`
        .mobile-menu-btn{
          display:none;
          position:fixed;
          top:15px;
          left:15px;
          z-index:1100;
        }

        .admin-sidebar{
          width:250px;
          min-height:100vh;
          background:#1e293b;
          padding:20px;
          transition:0.3s;
        }

        .sidebar-logo{
          color:white;
          font-size:22px;
          font-weight:700;
          margin-bottom:30px;
          text-align:center;
        }

        .sidebar-link{
          display:block;
          color:#cbd5e1;
          text-decoration:none;
          padding:12px 15px;
          border-radius:10px;
          margin-bottom:8px;
          transition:0.3s;
        }

        .sidebar-link:hover{
          background:#334155;
          color:white;
        }

        .sidebar-link.active{
          background:#4f46e5;
          color:white;
        }

        @media (max-width: 768px){

          .mobile-menu-btn{
            display:block;
          }

          .admin-sidebar{
            position:fixed;
            left:-260px;
            top:0;
            z-index:1050;
            height:100%;
          }

          .admin-sidebar.open{
            left:0;
          }
        }
      `}</style>

      <button
        className="btn btn-primary mobile-menu-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <div className={`admin-sidebar ${open ? "open" : ""}`}>

        <div className="sidebar-logo">
          🎓 CodeLab LMS
        </div>

        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={
              location.pathname === item.path
                ? "sidebar-link active"
                : "sidebar-link"
            }
            onClick={() => setOpen(false)}
          >
            {item.name}
          </Link>
        ))}

      </div>
    </>
  );
}

export default AdminSidebar;