import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Home from "./pages/Home";
import CourseDetails from "./pages/CourseDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/admin/Dashboard";
import Courses from "./pages/admin/Courses";
import Students from "./pages/admin/Students";
import Enrollments from "./pages/admin/Enrollments";
import Materials from "./pages/admin/Materials";

import StudentDashboard from "./pages/student/Dashboard";
import MyCourses from "./pages/student/MyCourses";
import StudentMaterials from "./pages/student/Materials";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function AppContent() {
  const location = useLocation();

  const isDashboardRoute =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/student");

  return (
    <>
      {!isDashboardRoute && <Navbar />}

      <Routes>

        {}

        <Route path="/" element={<Home />} />

        <Route
          path="/course/:id"
          element={<CourseDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />
       <Route path="/register"
        element={<Register />} />
        {}

        <Route
          path="/admin"
          element={<Dashboard />}
        />

        <Route
          path="/admin/courses"
          element={<Courses />}
        />

        <Route
          path="/admin/students"
          element={<Students />}
        />

        <Route
          path="/admin/enrollments"
          element={<Enrollments />}
        />

        <Route
          path="/admin/materials"
          element={<Materials />}
        />

        {}

        <Route
          path="/student"
          element={<StudentDashboard />}
        />

       <Route
       path="/student/my-courses"
       element={<MyCourses />}
      />

      <Route
      path="/student/materials"
      element={<StudentMaterials />}
      />
      
      </Routes>

      {!isDashboardRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;