import db from "../config/db.js";

export const getStats = async (req, res) => {
  try {
    const [[courses]] = await db.query(
      "SELECT COUNT(*) total FROM courses"
    );

    const [[students]] = await db.query(
      "SELECT COUNT(*) total FROM students"
    );

    const [[enrollments]] = await db.query(
      "SELECT COUNT(*) total FROM registrations"
    );

    const [[materials]] = await db.query(
      "SELECT COUNT(*) total FROM courselink"
    );

    res.json({
      courses: courses.total,
      students: students.total,
      enrollments: enrollments.total,
      materials: materials.total
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};