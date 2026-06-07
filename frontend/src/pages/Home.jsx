import React, { useEffect, useState } from "react";
import API from "../services/api";
import CourseCard from "../components/CourseCard";

function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const res = await API.get("/courses");
      setCourses(res.data);
    };

    fetchCourses();
  }, []);

  return (
    <>
      {}
      <section className="hero">
        <div className="container">

          <h1>
            Master New Skills & Build Your Future 🚀
          </h1>

          <p>
            Join professional online courses and learn real-world skills
          </p>

          <a href="#courses" className="btn btn-main mt-3">
            Explore Courses
          </a>

        </div>
      </section>

      {}
      <div className="container text-center mt-5">
        <div className="row">

          <div className="col-md-4">
            <h2>{courses.length}+</h2>
            <p>Courses</p>
          </div>

          <div className="col-md-4">
            <h2>500+</h2>
            <p>Students</p>
          </div>

          <div className="col-md-4">
            <h2>100%</h2>
            <p>Practical Learning</p>
          </div>

        </div>
      </div>

      {}
      <div className="container py-5" id="courses">

        <h2 className="text-center fw-bold mb-4">
          Featured Courses
        </h2>

        <div className="row">
          {courses.map((course) => (
            <CourseCard key={course.course_id} course={course} />
          ))}
        </div>

      </div>
    </>
  );
}

export default Home;