function AdminNavbar() {

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <>
      <style>{`
        .admin-navbar{
          background:#fff;
          padding:15px 25px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          box-shadow:0 2px 10px rgba(0,0,0,0.08);
          border-bottom:1px solid #eee;
          position:sticky;
          top:0;
          z-index:100;
        }

        .admin-navbar h4{
          margin:0;
          font-weight:700;
          color:#1e293b;
        }

        .admin-right{
          display:flex;
          align-items:center;
          gap:15px;
        }

        .admin-user{
          font-weight:600;
          color:#475569;
        }

        @media (max-width:768px){

          .admin-navbar{
            padding:12px 15px;
            flex-direction:column;
            gap:12px;
            text-align:center;
          }

          .admin-right{
            width:100%;
            justify-content:center;
            flex-wrap:wrap;
          }

          .admin-user{
            font-size:14px;
          }

          .logout-btn{
            width:100%;
            max-width:220px;
          }
        }
      `}</style>

      <div className="admin-navbar">

        <div>
          <h4>CodeLab Admin</h4>
        </div>

        <div className="admin-right">

          <span className="admin-user">
            Administrator
          </span>

          <button
            className="btn btn-danger logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>
    </>
  );
}

export default AdminNavbar;