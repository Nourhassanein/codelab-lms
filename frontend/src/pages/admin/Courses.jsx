import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";
import "../../style/Courses.css";
function Courses() {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    course_name: "",
    description: "",
    hours: "",
    lesson: "",
    price: "",
    discount: "",
    status: "active"
  });

  const [image, setImage] = useState(null);

 
  const [viewMode, setViewMode] = useState("cards");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const coursesPerPage = 6;

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const openAddModal = () => {
    setEditingId(null);

    setForm({
      course_name: "",
      description: "",
      hours: "",
      lesson: "",
      price: "",
      discount: "",
      status: "active"
    });

    setImage(null);
    setShowModal(true);
  };

  const openEditModal = (course) => {
    setEditingId(course.course_id);

    setForm({
      course_name: course.course_name,
      description: course.description,
      hours: course.hours,
      lesson: course.lesson,
      price: course.price,
      discount: course.discount,
      status: course.status
    });

    setImage(null);
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    if (image) {
      data.append("image", image);
    }

    try {
      if (editingId) {
        await API.put(`/courses/${editingId}`, data);
      } else {
        await API.post("/courses", data);
      }

      loadCourses();
      setShowModal(false);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await API.delete(`/courses/${id}`);
      loadCourses();
    } catch (err) {
      console.log(err);
    }
  };

  
  const filteredCourses = courses.filter((course) =>
    course.course_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  
  const totalPages = Math.ceil(
    filteredCourses.length / coursesPerPage
  );

  const indexOfLastCourse =
    currentPage * coursesPerPage;

  const indexOfFirstCourse =
    indexOfLastCourse - coursesPerPage;

  const currentCourses =
    filteredCourses.slice(
      indexOfFirstCourse,
      indexOfLastCourse
    );

  return (
    <AdminLayout>
      <div className="container-fluid">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Courses Management</h2>

          <button
            className="btn btn-primary"
            onClick={openAddModal}
          >
            Add Course
          </button>
        </div>

        {/* Search + View Toggle */}
        <div className="card shadow-sm mb-4">
          <div className="card-body d-flex justify-content-between align-items-center flex-wrap gap-3">

            <input
              type="text"
              className="form-control"
              placeholder="Search courses..."
              style={{ maxWidth: "300px" }}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

            <div>
              <button
                className={`btn me-2 ${
                  viewMode === "cards"
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() =>
                  setViewMode("cards")
                }
              >
                Card View
              </button>

              <button
                className={`btn ${
                  viewMode === "table"
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() =>
                  setViewMode("table")
                }
              >
                Table View
              </button>
            </div>

          </div>
        </div>

        {viewMode === "cards" ? (

          <div className="row">

            {currentCourses.map((course) => (

              <div
                key={course.course_id}
                className="col-lg-4 col-md-6 mb-4"
              >

                <div className="card shadow-sm h-100">

                  <img
                    src={`http://localhost:5000/uploads/${course.image}`}
                    alt={course.course_name}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover"
                    }}
                  />

                  <div className="card-body">

                    <h5>
                      {course.course_name}
                    </h5>

                    <p>
                      {course.description}
                    </p>

                    <div className="mb-2">
                      <strong>Price:</strong> $
                      {course.price}
                    </div>

                    <div className="mb-2">
                      <strong>Hours:</strong>{" "}
                      {course.hours}
                    </div>

                    <div className="mb-2">
                      <strong>Lessons:</strong>{" "}
                      {course.lesson}
                    </div>

                    <span className="badge bg-success">
                      {course.status}
                    </span>

                  </div>

                  <div className="card-footer">

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        openEditModal(course)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteCourse(course.course_id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="card shadow-sm">
            <div className="card-body table-responsive">

              <table className="table table-hover align-middle">

                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Course</th>
                    <th>Price</th>
                    <th>Hours</th>
                    <th>Lessons</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {currentCourses.map((course) => (

                    <tr key={course.course_id}>

                      <td>
                        <img
                          src={`http://localhost:5000/uploads/${course.image}`}
                          alt={course.course_name}
                          width="70"
                          height="50"
                          style={{
                            objectFit: "cover",
                            borderRadius: "8px"
                          }}
                        />
                      </td>

                      <td>{course.course_name}</td>
                      <td>${course.price}</td>
                      <td>{course.hours}</td>
                      <td>{course.lesson}</td>

                      <td>
                        <span className="badge bg-success">
                          {course.status}
                        </span>
                      </td>

                      <td>

                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() =>
                            openEditModal(course)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteCourse(course.course_id)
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

        )}

        {}
        <div className="d-flex justify-content-center mt-4">

          {[...Array(totalPages)].map(
            (_, index) => (

              <button
                key={index}
                className={`btn me-2 ${
                  currentPage === index + 1
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>

            )
          )}

        </div>

      </div>

      {showModal && (

        <div
          className="modal d-block"
          style={{
            background:
              "rgba(0,0,0,0.5)"
          }}
        >

          <div className="modal-dialog modal-lg">

            <div className="modal-content">

              <form onSubmit={handleSubmit}>

                <div className="modal-header">
                  <h5>
                    {editingId
                      ? "Edit Course"
                      : "Add Course"}
                  </h5>
                </div>

                <div className="modal-body">

                  <input
                    type="text"
                    name="course_name"
                    className="form-control mb-2"
                    placeholder="Course Name"
                    value={form.course_name}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    name="description"
                    className="form-control mb-2"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    name="hours"
                    className="form-control mb-2"
                    placeholder="Hours"
                    value={form.hours}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    name="lesson"
                    className="form-control mb-2"
                    placeholder="Lessons"
                    value={form.lesson}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    name="price"
                    className="form-control mb-2"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    name="discount"
                    className="form-control mb-2"
                    placeholder="Discount"
                    value={form.discount}
                    onChange={handleChange}
                  />

                  <select
                    name="status"
                    className="form-control mb-2"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="active">
                      Active
                    </option>
                    <option value="upcoming">
                      Upcoming
                    </option>
                    <option value="finished">
                      Finished
                    </option>
                  </select>

                  <input
                    type="file"
                    className="form-control"
                    onChange={(e) =>
                      setImage(
                        e.target.files[0]
                      )
                    }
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
                    Save Course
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

export default Courses;
