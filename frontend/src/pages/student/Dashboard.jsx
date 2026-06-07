import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      if (!user.student_id) {
        setLoading(false);
        return;
      }

      const res = await API.get(
        `/students/my-courses/${user.student_id}`
      );

      setCourses(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const paidCourses = courses.filter(
    (c) => c.payment_status === "paid"
  ).length;

  const unpaidCourses = courses.filter(
    (c) => c.payment_status === "unpaid"
  ).length;

  if (loading) {
    return (
      <div className="container-fluid p-5">
        <h4>Loading Dashboard...</h4>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#f4f7fc",
        minHeight: "100vh",
        padding: "30px"
      }}
    >
      {}
      <div className="mb-4">
        <h2
          style={{
            fontWeight: "700",
            marginBottom: "5px"
          }}
        >
          Welcome Back 👋
        </h2>

        <p
          style={{
            color: "#6c757d",
            marginBottom: "0"
          }}
        >
          Manage your courses and learning materials.
        </p>
      </div>

      {}
      <div className="row mb-4">

        <div className="col-md-4 mb-3">
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "25px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.08)"
            }}
          >
            <h6 className="text-muted">
              Total Courses
            </h6>

            <h1
              style={{
                fontWeight: "700",
                color: "#0d6efd"
              }}
            >
              {courses.length}
            </h1>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "25px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.08)"
            }}
          >
            <h6 className="text-muted">
              Paid Courses
            </h6>

            <h1
              style={{
                fontWeight: "700",
                color: "#198754"
              }}
            >
              {paidCourses}
            </h1>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "25px",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.08)"
            }}
          >
            <h6 className="text-muted">
              Unpaid Courses
            </h6>

            <h1
              style={{
                fontWeight: "700",
                color: "#ffc107"
              }}
            >
              {unpaidCourses}
            </h1>
          </div>
        </div>

      </div>

      {}
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "25px",
          marginBottom: "40px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)"
        }}
      >
        <h4
          style={{
            fontWeight: "700",
            marginBottom: "20px"
          }}
        >
          Quick Actions
        </h4>

        <div className="row">

          <div className="col-md-6 mb-3">
            <Link
              to="/student/my-courses"
              className="btn btn-primary w-100"
              style={{
                padding: "15px",
                borderRadius: "12px",
                fontWeight: "600"
              }}
            >
              📚 My Courses
            </Link>
          </div>

          <div className="col-md-6 mb-3">
            <Link
              to="/student/materials"
              className="btn btn-success w-100"
              style={{
                padding: "15px",
                borderRadius: "12px",
                fontWeight: "600"
              }}
            >
              📂 Learning Materials
            </Link>
          </div>

        </div>
      </div>

      {/* COURSE SECTION */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h3
          style={{
            fontWeight: "700"
          }}
        >
          My Courses
        </h3>

        <span className="badge bg-primary p-2">
          {courses.length} Courses
        </span>

      </div>

      <div className="row">

        {courses.length === 0 ? (
          <div className="col-12">

            <div
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "40px",
                textAlign: "center",
                boxShadow:
                  "0 10px 25px rgba(0,0,0,0.08)"
              }}
            >
              <h4>No courses found</h4>
            </div>

          </div>
        ) : (

          courses.map((course) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={course.course_id}
            >

              <div
                style={{
                  background: "#fff",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,0.08)",
                  transition: "0.3s"
                }}
              >

                <img
                  src={`http://localhost:5000/uploads/${course.image}`}
                  alt={course.course_name}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover"
                  }}
                />

                <div
                  style={{
                    padding: "20px"
                  }}
                >

                  <h5
                    style={{
                      fontWeight: "700"
                    }}
                  >
                    {course.course_name}
                  </h5>

                  <p
                    style={{
                      color: "#6c757d",
                      minHeight: "60px"
                    }}
                  >
                    {course.description}
                  </p>

                  <hr />

                  <p>
                    <strong>Hours:</strong>{" "}
                    {course.hours}
                  </p>

                  <p>
                    <strong>Lessons:</strong>{" "}
                    {course.lesson}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}

                    <span
                      className={`badge ${
                        course.payment_status ===
                        "paid"
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {course.payment_status}
                    </span>
                  </p>

                </div>

                <div
                  style={{
                    padding: "20px",
                    borderTop:
                      "1px solid #eee"
                  }}
                >

                  <div className="d-grid gap-2">

                    <Link
                      to="/student/my-courses"
                      className="btn btn-primary"
                    >
                      View Course
                    </Link>

                    <Link
                      to="/student/materials"
                      className="btn btn-outline-success"
                    >
                      Materials
                    </Link>

                  </div>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Dashboard;