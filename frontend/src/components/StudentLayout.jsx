import { Link, Outlet } from "react-router-dom";

function StudentLayout() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {}
      <div style={{
        width: "250px",
        background: "#111827",
        color: "#fff",
        padding: "20px"
      }}>

        <h3 style={{ marginBottom: "20px" }}>
          LMS Student
        </h3>

        <p style={{ fontSize: "14px", opacity: 0.7 }}>
          {user.email}
        </p>

        <hr style={{ borderColor: "#333" }} />

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

          <Link to="/student/dashboard" style={linkStyle}>Dashboard</Link>
          <Link to="/student/courses" style={linkStyle}>My Courses</Link>
          <Link to="/student/progress" style={linkStyle}>Progress</Link>
          <Link to="/student/certificates" style={linkStyle}>Certificates</Link>

        </nav>

      </div>

      {}
      <div style={{ flex: 1, padding: "20px", background: "#f3f4f6" }}>
        <Outlet />
      </div>

    </div>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  padding: "10px",
  borderRadius: "6px",
  background: "#1f2937"
};

export default StudentLayout;