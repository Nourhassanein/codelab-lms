import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    students: 0,
    enrollments: 0,
    materials: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

 

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Enrollments Growth",
        data: [5, 10, 20, 35, 50, stats.enrollments || 60],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.4
      }
    ]
  };

  const barData = {
    labels: ["Courses", "Students", "Enrollments", "Materials"],
    datasets: [
      {
        label: "System Overview",
        data: [
          stats.courses,
          stats.students,
          stats.enrollments,
          stats.materials
        ],
        backgroundColor: [
          "#3b82f6",
          "#22c55e",
          "#a855f7",
          "#f59e0b"
        ]
      }
    ]
  };

  return (
    <AdminLayout>

      <style>{`
        .dash {
          background: #f4f6f9;
          min-height: 100vh;
          padding: 20px;
        }

        .title {
          font-size: 26px;
          font-weight: 800;
          margin-bottom: 20px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 25px;
        }

        .card {
          background: white;
          padding: 18px;
          border-radius: 14px;
          box-shadow: 0 6px 15px rgba(0,0,0,0.06);
        }

        .num {
          font-size: 26px;
          font-weight: 800;
        }

        .charts {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 15px;
        }

        @media (max-width: 900px) {
          .charts {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dash">

        {}
        <div className="title">📊 Analytics Dashboard</div>

        {}
        <div className="grid">

          <div className="card">
            📚 <div>Total Courses</div>
            <div className="num">{stats.courses}</div>
          </div>

          <div className="card">
            👩‍🎓 <div>Total Students</div>
            <div className="num">{stats.students}</div>
          </div>

          <div className="card">
            🧾 <div>Enrollments</div>
            <div className="num">{stats.enrollments}</div>
          </div>

          <div className="card">
            📦 <div>Materials</div>
            <div className="num">{stats.materials}</div>
          </div>

        </div>

        {}
        <div className="charts">

          {}
          <div className="card">
            <h4>📈 Enrollment Growth</h4>
            <Line data={lineData} />
          </div>

          {}
          <div className="card">
            <h4>📊 Overview</h4>
            <Bar data={barData} />
          </div>

        </div>

      </div>

    </AdminLayout>
  );
}

export default Dashboard;