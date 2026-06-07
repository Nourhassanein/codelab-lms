import { useEffect, useState, useMemo } from "react";
import API from "../../services/api";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [favorites, setFavorites] = useState([]);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    loadCourses();

    const savedFav = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(savedFav);
  }, []);

  const loadCourses = async () => {
    try {
      const res = await API.get(
        `/students/my-courses/${user.student_id}`
      );
      setCourses(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  
  const toggleFavorite = (id) => {
    let updated = [];

    if (favorites.includes(id)) {
      updated = favorites.filter((f) => f !== id);
    } else {
      updated = [...favorites, id];
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  
  const filteredCourses = useMemo(() => {
    return courses
      .filter((c) => {
        if (filter === "paid") return c.payment_status === "paid";
        if (filter === "free") return c.payment_status !== "paid";
        return true;
      })
      .filter((c) =>
        c.course_name?.toLowerCase().includes(search.toLowerCase())
      );
  }, [courses, search, filter]);

  
  const recommended = useMemo(() => {
    return courses
      .filter((c) => c.hours >= 10) // example logic
      .slice(0, 3);
  }, [courses]);


  const continueLearning = useMemo(() => {
    return courses.slice(-2);
  }, [courses]);


  const getProgress = (id) => {
    return (id * 13) % 100; 
  };

  return (
    <div className="lms">

      <style>{`
        .lms{
          background:#f4f6fb;
          min-height:100vh;
          padding:20px;
        }

        .cardx{
          background:white;
          border-radius:16px;
          padding:15px;
          box-shadow:0 4px 15px rgba(0,0,0,0.06);
          transition:0.25s ease;
        }

        .cardx:hover{
          transform:translateY(-6px);
        }

        .progress-bar{
          height:6px;
          background:#e5e7eb;
          border-radius:10px;
          overflow:hidden;
        }

        .progress{
          height:100%;
          background:#4f46e5;
        }

        .badge{
          font-size:11px;
          padding:5px 8px;
          border-radius:20px;
        }

        .fav{
          cursor:pointer;
          font-size:18px;
        }

        .section-title{
          font-weight:700;
          margin:15px 0;
        }
      `}</style>

      {}
      <div className="d-flex justify-content-between mb-4">

        <div>
          <h2>📚 My Learning Dashboard</h2>
          <small className="text-muted">
            Continue learning, track progress & recommendations
          </small>
        </div>

        <div className="d-flex gap-2">

          <input
            className="form-control"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="paid">Paid</option>
            <option value="free">Free</option>
          </select>

        </div>

      </div>

      {}
      <h5 className="section-title">🔥 Continue Learning</h5>

      <div className="row mb-4">
        {continueLearning.map((c) => (
          <div className="col-md-6" key={c.course_id}>

            <div className="cardx">

              <h6>{c.course_name}</h6>

              <div className="progress-bar my-2">
                <div
                  className="progress"
                  style={{ width: `${getProgress(c.course_id)}%` }}
                />
              </div>

              <small>
                Progress: {getProgress(c.course_id)}%
              </small>

              <div className="mt-2">
                <button className="btn btn-primary btn-sm">
                  ▶ Resume Course
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

      {}
      <h5 className="section-title">🧠 Recommended for You</h5>

      <div className="row mb-4">

        {recommended.map((c) => (
          <div className="col-md-4" key={c.course_id}>

            <div className="cardx">

              <div className="d-flex justify-content-between">

                <h6>{c.course_name}</h6>

                {}
                <span
                  className="fav"
                  onClick={() => toggleFavorite(c.course_id)}
                >
                  {favorites.includes(c.course_id) ? "❤️" : "🤍"}
                </span>

              </div>

              <p className="text-muted small">
                {c.description}
              </p>

              <span className="badge bg-primary">
                {c.payment_status}
              </span>

            </div>

          </div>
        ))}

      </div>

      {}
      <h5 className="section-title">📘 All Courses</h5>

      <div className="row">

        {filteredCourses.map((c) => (
          <div className="col-lg-4 col-md-6 mb-4" key={c.course_id}>

            <div className="cardx">

              <img
                src={`http://localhost:5000/uploads/${c.image}`}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "12px"
                }}
              />

              <div className="mt-2 d-flex justify-content-between">

                <h6>{c.course_name}</h6>

                {/* FAVORITE */}
                <span
                  className="fav"
                  onClick={() => toggleFavorite(c.course_id)}
                >
                  {favorites.includes(c.course_id) ? "❤️" : "🤍"}
                </span>

              </div>

              {/* PROGRESS */}
              <div className="progress-bar my-2">
                <div
                  className="progress"
                  style={{ width: `${getProgress(c.course_id)}%` }}
                />
              </div>

              <small>{getProgress(c.course_id)}% completed</small>

              <div className="mt-2">
                <button className="btn btn-outline-primary btn-sm">
                  ▶ Continue
                </button>
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default MyCourses;