import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

function Students() {
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    full_name: "",
    phone: "",
    address: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const res = await API.get("/students");
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const openAddModal = () => {
    setEditingId(null);

    setForm({
      username: "",
      email: "",
      password: "",
      full_name: "",
      phone: "",
      address: ""
    });

    setShowModal(true);
  };

  const openEditModal = (student) => {
    setEditingId(student.student_id);

    setForm({
      username: student.username,
      email: student.email,
      password: "",
      full_name: student.full_name,
      phone: student.phone,
      address: student.address
    });

    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await API.put(`/students/${editingId}`, form);
      } else {
        await API.post("/students", form);
      }

      loadStudents();
      setShowModal(false);

    } catch (err) {
      console.log(err);
    }
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await API.delete(`/students/${id}`);
      loadStudents();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout>

      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Students Management</h2>

          <button
            className="btn btn-primary"
            onClick={openAddModal}
          >
            Add Student
          </button>
        </div>

        <div className="card shadow-sm">

          <div className="card-body">

            <table className="table table-hover">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {students.map((student) => (

                  <tr key={student.student_id}>
                    <td>{student.student_id}</td>
                    <td>{student.full_name}</td>
                    <td>{student.username}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.address}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          openEditModal(student)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteStudent(student.student_id)
                        }
                      >
                        Delete
                      </button>

                    </td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {showModal && (

        <div
          className="modal d-block"
          style={{
            background: "rgba(0,0,0,0.5)"
          }}
        >

          <div className="modal-dialog">

            <div className="modal-content">

              <form onSubmit={handleSubmit}>

                <div className="modal-header">
                  <h5>
                    {editingId
                      ? "Edit Student"
                      : "Add Student"}
                  </h5>
                </div>

                <div className="modal-body">

                  <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    className="form-control mb-2"
                    value={form.full_name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    className="form-control mb-2"
                    value={form.username}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control mb-2"
                    value={form.password}
                    onChange={handleChange}
                    required={!editingId}
                  />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    className="form-control mb-2"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    className="form-control"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="modal-footer">

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      setShowModal(false)
                    }
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Save
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      )}

    </AdminLayout>
  );
}

export default Students;