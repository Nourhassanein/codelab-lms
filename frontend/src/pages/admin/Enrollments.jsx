import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [filter, setFilter] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    course_name: "",
    price: "",
    payment_status: "unpaid",
    payment_method: "Credit Card"
  });

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    try {
      const res = await API.get("/enrollments");
      setEnrollments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addEnrollment = async () => {
    try {
      await API.post("/enrollments", form);
      setShowModal(false);

      setForm({
        full_name: "",
        email: "",
        course_name: "",
        price: "",
        payment_status: "unpaid",
        payment_method: "Credit Card"
      });

      loadEnrollments();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteEnrollment = async (id) => {
    if (!window.confirm("Remove enrollment?")) return;

    try {
      await API.delete(`/enrollments/${id}`);
      loadEnrollments();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredData = enrollments.filter((item) => {
    if (filter === "all") return true;
    return item.payment_status === filter;
  });


  const indexOfLast = currentPage * perPage;
  const indexOfFirst = indexOfLast - perPage;
  const currentData = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredData.length / perPage);

  
  const getStatusClass = (status) => {
    switch (status) {
      case "paid":
        return "bg-success status-badge";
      case "unpaid":
        return "bg-warning text-dark status-badge";
      default:
        return "bg-secondary status-badge";
    }
  };

  return (
    <AdminLayout>

      {}
      <style>{`
        .enroll-container {
          background: #f4f6f9;
          min-height: 100vh;
          padding: 20px;
        }

        .page-title {
          font-weight: 700;
          font-size: 24px;
          color: #1f2937;
        }

        .enroll-card {
          border: none;
          border-radius: 14px;
          overflow: hidden;
        }

        .table thead th {
          background: #f8fafc;
          font-weight: 700;
        }

        .status-badge {
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .btn-add {
          border-radius: 10px;
          font-weight: 600;
          padding: 10px 16px;
        }

        .filter-box {
          max-width: 200px;
          border-radius: 10px;
        }

        .pagination-box button {
          border-radius: 8px;
          min-width: 40px;
        }

        .modal-content {
          border-radius: 14px;
          border: none;
        }

        .form-control,
        .form-select {
          border-radius: 10px;
          min-height: 42px;
        }
      `}</style>

      <div className="enroll-container">

        {}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="page-title">Enrollment Management</h3>

          <button
            className="btn btn-success btn-add"
            onClick={() => setShowModal(true)}
          >
            + Add New Enrollment
          </button>
        </div>

        {}
        <div className="mb-3">
          <select
            className="form-select filter-box"
            onChange={(e) => {
              setFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="all">All</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
          </select>
        </div>

        {}
        <div className="card shadow-sm enroll-card">
          <div className="card-body p-0 table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentData.map((item) => (
                  <tr key={item.register_id}>

                    <td>{item.register_id}</td>

                    <td>
                      <div className="fw-semibold">{item.full_name}</div>
                      <small className="text-muted">{item.email}</small>
                    </td>

                    <td className="fw-semibold">{item.course_name}</td>

                    <td>
                      <div className="fw-semibold">${item.price}</div>
                      <small className="text-muted">{item.payment_method}</small>
                    </td>

                    <td>
                      <span className={getStatusClass(item.payment_status)}>
                        {item.payment_status}
                      </span>
                    </td>

                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-danger me-1"
                        onClick={() => deleteEnrollment(item.register_id)}
                      >
                        🗑️
                      </button>

                      <button className="btn btn-sm btn-outline-secondary">
                        🔗
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </div>

        {}
        <div className="d-flex justify-content-center mt-3 pagination-box">
          <button
            className="btn btn-light btn-sm me-2"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            ‹
          </button>

          <span>
            Page {currentPage} of {totalPages || 1}
          </span>

          <button
            className="btn btn-light btn-sm ms-2"
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            ›
          </button>
        </div>

        {}
        {showModal && (
          <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content p-3">

                <h5>Add Enrollment</h5>

                <input className="form-control my-1" placeholder="Full Name"
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })} />

                <input className="form-control my-1" placeholder="Email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />

                <input className="form-control my-1" placeholder="Course"
                  onChange={(e) => setForm({ ...form, course_name: e.target.value })} />

                <input className="form-control my-1" placeholder="Price"
                  onChange={(e) => setForm({ ...form, price: e.target.value })} />

                <select className="form-select my-1"
                  onChange={(e) => setForm({ ...form, payment_status: e.target.value })}>
                  <option value="unpaid">unpaid</option>
                  <option value="paid">paid</option>
                </select>

                <div className="d-flex justify-content-end gap-2 mt-2">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>

                  <button className="btn btn-success" onClick={addEnrollment}>
                    Save
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}

export default Enrollments;