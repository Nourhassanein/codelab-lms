import { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";

function StudentMaterials() {
  const { id } = useParams();

  const [materials, setMaterials] = useState([]);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [viewMode, setViewMode] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);

  const materialsPerPage = 6;

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await API.get("/materials");
      setMaterials(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const courseMaterials = useMemo(() => {
    return materials.filter((m) => m.course_id == id);
  }, [materials, id]);

  const uniqueCourses = useMemo(() => {
    return [...new Set(courseMaterials.map((m) => m.course_name))];
  }, [courseMaterials]);

  const filtered = useMemo(() => {
    return courseMaterials.filter((m) => {
      const matchSearch =
        m.title?.toLowerCase().includes(search.toLowerCase());

      const matchCourse =
        courseFilter === "all" || m.course_name === courseFilter;

      return matchSearch && matchCourse;
    });
  }, [courseMaterials, search, courseFilter]);

  const totalPages = Math.ceil(filtered.length / materialsPerPage);

  const indexOfLast = currentPage * materialsPerPage;
  const indexOfFirst = indexOfLast - materialsPerPage;

  const currentMaterials = filtered.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, courseFilter]);

  return (
    <div className="lms-wrapper">

      {}
      <style>{`
        .lms-wrapper{
          background:#f3f6fb;
          min-height:100vh;
          padding:20px;
        }

        .lms-header{
          background:white;
          border-radius:16px;
          padding:18px 22px;
          box-shadow:0 4px 20px rgba(0,0,0,0.06);
        }

        .lms-title{
          font-weight:700;
          margin:0;
        }

        .lms-sub{
          color:#6c757d;
          font-size:13px;
        }

        .lms-card{
          border-radius:14px;
          border:none;
          box-shadow:0 4px 15px rgba(0,0,0,0.05);
          transition:0.25s ease;
        }

        .lms-card:hover{
          transform:translateY(-6px);
          box-shadow:0 12px 30px rgba(0,0,0,0.10);
        }

        .stat-box{
          background:white;
          border-radius:14px;
          padding:15px;
          box-shadow:0 3px 12px rgba(0,0,0,0.05);
        }

        .stat-box h2{
          margin:0;
          font-weight:700;
        }

        .badge-course{
          background:#eef2ff;
          color:#4f46e5;
          padding:4px 10px;
          border-radius:20px;
          font-size:12px;
        }

        .btn-link{
          font-size:13px;
          border-radius:10px;
          padding:6px 10px;
        }

        table{
          background:white;
          border-radius:12px;
          overflow:hidden;
        }

        thead{
          background:#f1f3f9;
        }

        .recent-box{
          background:white;
          border-radius:14px;
          padding:15px;
          box-shadow:0 4px 15px rgba(0,0,0,0.05);
        }
      `}</style>

      {}
      <div className="lms-header d-flex justify-content-between align-items-center mb-4">

        <div>
          <h3 className="lms-title">📚 Learning Materials</h3>
          <div className="lms-sub">Search, filter, and access your course files</div>
        </div>

        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() =>
            setViewMode(viewMode === "table" ? "cards" : "table")
          }
        >
          {viewMode === "table" ? "Cards View" : "Table View"}
        </button>

      </div>

      {}
      <div className="row mb-4">

        <div className="col-md-4">
          <div className="stat-box">
            <div className="text-muted">Total Materials</div>
            <h2>{courseMaterials.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-box">
            <div className="text-muted">Courses</div>
            <h2>{uniqueCourses.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="stat-box">
            <div className="text-muted">Filtered</div>
            <h2>{filtered.length}</h2>
          </div>
        </div>

      </div>

      <div className="row">

        {}
        <div className="col-lg-9">

          {/* FILTER */}
          <div className="row mb-3">

            <div className="col-md-8">
              <input
                className="form-control"
                placeholder="Search materials..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
              >
                <option value="all">All Courses</option>
                {uniqueCourses.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {}
          {viewMode === "table" ? (

            <table className="table shadow-sm">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Course</th>
                  <th>Title</th>
                  <th>Link</th>
                </tr>
              </thead>

              <tbody>
                {currentMaterials.map((m) => (
                  <tr key={m.material_id}>
                    <td>{m.material_id}</td>
                    <td>
                      <span className="badge-course">
                        {m.course_name}
                      </span>
                    </td>
                    <td>{m.title}</td>

                    {}
                    <td>
                      <a
                        href={m.link}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-primary btn-link"
                      >
                        Open Material
                      </a>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          ) : (

            <div className="row">

              {currentMaterials.map((m) => (
                <div className="col-md-6 col-lg-4 mb-3" key={m.material_id}>

                  <div className="card lms-card p-3">

                    <h6>{m.title}</h6>

                    <span className="badge-course mb-2 d-inline-block">
                      {m.course_name}
                    </span>

                    <a
                      href={m.link}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-primary"
                    >
                      Open Material
                    </a>

                  </div>

                </div>
              ))}

            </div>

          )}

          {}
          <div className="d-flex justify-content-center mt-3">

            <button className="btn btn-light me-2">Prev</button>

            <span>
              Page {currentPage} / {totalPages || 1}
            </span>

            <button className="btn btn-light ms-2">Next</button>

          </div>

        </div>

        {}
        <div className="col-lg-3">

          <div className="recent-box">

            <h6>🕒 Recent Materials</h6>

            {[...courseMaterials].slice(-5).reverse().map((m) => (
              <div key={m.material_id} className="mb-2">
                <small className="fw-bold">{m.title}</small><br />
                <small className="text-muted">{m.course_name}</small>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default StudentMaterials;