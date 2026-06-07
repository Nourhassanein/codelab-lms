import React from "react";
import { Link } from "react-router-dom";

function CourseCard({ course }) {
  const finalPrice =
    Number(course.price) - Number(course.discount);

  const imageUrl = `http://localhost:5000/uploads/${course.image}`;

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card course-card h-100">

        <img
          src={imageUrl}
          alt={course.course_name}
          className="course-img"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x400?text=Course+Image";
          }}
        />

        <div className="card-body d-flex flex-column p-4">

          <h5 className="fw-bold mb-2">
            {course.course_name}
          </h5>

          <p className="text-muted flex-grow-1">
            {course.description?.length > 100
              ? course.description.substring(0, 100) + "..."
              : course.description}
          </p>

          <div className="mb-3">
            <span className="price-old me-2">
              ${course.price}
            </span>

            <span className="price-new">
              ${finalPrice}
            </span>
          </div>

          <Link
            to={`/course/${course.course_id}`}
            className="btn btn-main w-100"
          >
            View Details
          </Link>

        </div>

      </div>
    </div>
  );
}

export default CourseCard;