import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

function Materials() {
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    course_id: "",
    title: "",
    link: ""
  });

  useEffect(() => {
    loadMaterials();
    loadCourses();
  }, []);

  const loadMaterials = async () => {
    try {
      const res = await API.get("/materials");
      setMaterials(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addMaterial = async () => {
    try {
      await API.post("/materials", formData);

      setFormData({
        course_id: "",
        title: "",
        link: ""
      });

      setShowForm(false);

      loadMaterials();

      alert("Material Added Successfully");
    } catch (err) {
      console.log(err);
      alert("Failed to add material");
    }
  };

  const editMaterial = async (item) => {
    const title = prompt(
      "Edit Material Title",
      item.title
    );

    if (!title) return;

    try {
      await API.put(`/materials/${item.link_id}`, {
        title,
        link: item.link
      });

      loadMaterials();

      alert("Material Updated");
    } catch (err) {
      console.log(err);
    }
  };

  const deleteMaterial = async (id) => {
    if (!window.confirm("Delete this material?"))
      return;

    try {
      await API.delete(`/materials/${id}`);
      loadMaterials();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredMaterials = materials.filter(
    (item) => {
      const matchSearch =
        item.title
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchCourse =
        selectedCourse === "" ||
        item.course_name === selectedCourse;

      return matchSearch && matchCourse;
    }
  );

  return (
    <AdminLayout>
      <div className="materials-page">

        <div className="materials-header d-flex justify-content-between align-items-center">
          <h1>Course Materials</h1>

          <button
            className="btn btn-success"
            onClick={() => setShowForm(true)}
          >
            + Add Material
          </button>
        </div>

        {showForm && (
          <div className="custom-modal">

            <div className="custom-modal-content">

              <div className="d-flex justify-content-between align-items-center mb-4">

                <h4>Add New Material</h4>

                <button
                  className="btn-close"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  ✕
                </button>

              </div>

              <select
                className="form-control mb-3"
                value={formData.course_id}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    course_id: e.target.value
                  })
                }
              >
                <option value="">
                  Select Course
                </option>

                {courses.map((course) => (
                  <option
                    key={course.course_id}
                    value={course.course_id}
                  >
                    {course.course_name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Material Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value
                  })
                }
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Material Link"
                value={formData.link}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    link: e.target.value
                  })
                }
              />

              <div className="d-flex gap-2">

                <button
                  className="btn btn-success"
                  onClick={addMaterial}
                >
                  Save Material
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() =>
                    setShowForm(false)
                  }
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>
        )}

        <div className="materials-card">

          <div className="materials-topbar">

            <select
              className="form-select filter-select"
              value={selectedCourse}
              onChange={(e) =>
                setSelectedCourse(
                  e.target.value
                )
              }
            >
              <option value="">
                All Courses
              </option>

              {courses.map((course) => (
                <option
                  key={course.course_id}
                  value={course.course_name}
                >
                  {course.course_name}
                </option>
              ))}
            </select>

            <input
              type="text"
              className="form-control search-input"
              placeholder="Search Material..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <div className="table-responsive">

            <table className="table materials-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Course</th>
                  <th>Title</th>
                  <th>Link</th>
                  <th width="180">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {filteredMaterials.map(
                  (item) => (
                    <tr
                      key={item.link_id}
                    >
                      <td>
                        {item.link_id}
                      </td>

                      <td>
                        {
                          item.course_name
                        }
                      </td>

                      <td>
                        {item.title}
                      </td>

                      <td>
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Open Material
                        </a>
                      </td>

                      <td>

                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() =>
                            editMaterial(
                              item
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteMaterial(
                              item.link_id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>
                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}

export default Materials;