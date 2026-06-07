import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function CourseDetails() {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await API.get(`/courses/${id}`);
        setCourse(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h3>Loading Course...</h3>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container py-5 text-center">
        <h3>Course Not Found</h3>
      </div>
    );
  }

  const finalPrice =
    Number(course.price) - Number(course.discount);

  const imageUrl =
    `http://localhost:5000/uploads/${course.image}`;

  return (
    <div className="container py-5">

      <div className="details-container">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4">

            <img
              src={imageUrl}
              alt={course.course_name}
              className="details-img img-fluid"
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/800x500?text=Course+Image";
              }}
            />

          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold mb-3">
              {course.course_name}
            </h2>

            <p className="text-muted fs-5">
              {course.description}
            </p>

            <hr />

            <div className="mb-3">
              <p>
                ⏱ <strong>Hours:</strong> {course.hours}
              </p>

              <p>
                📚 <strong>Lessons:</strong> {course.lesson}
              </p>

              <p>
                📈 <strong>Status:</strong> {course.status}
              </p>
            </div>

            <div className="mb-4">
              <span className="price-old me-3">
                ${course.price}
              </span>

              <span className="price-new">
                ${finalPrice}
              </span>
            </div>

            <a
              href={`https://wa.me/96170000000?text=Hello, I want to register in the ${course.course_name} course.`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-success btn-lg w-100"
            >
              Contact on WhatsApp
            </a>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CourseDetails;