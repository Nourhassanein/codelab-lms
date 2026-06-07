import db from "../config/db.js";

export const getEnrollments = async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
      r.register_id,
      s.full_name,
      c.course_name,
      r.price,
      r.payment_status,
      r.register_date
      FROM registrations r
      JOIN students s
      ON r.student_id=s.student_id
      JOIN courses c
      ON r.course_id=c.course_id
      ORDER BY r.register_id DESC
    `);

    res.json(rows);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};

export const addEnrollment = async (req, res) => {
  try {

    const {
      student_id,
      course_id,
      price,
      payment_status
    } = req.body;

    await db.query(
      `INSERT INTO registrations
      (student_id,course_id,price,payment_status)
      VALUES (?,?,?,?)`,
      [
        student_id,
        course_id,
        price,
        payment_status
      ]
    );

    res.status(201).json({
      message: "Enrollment added"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};

export const deleteEnrollment = async (req, res) => {
  try {

    await db.query(
      "DELETE FROM registrations WHERE register_id=?",
      [req.params.id]
    );

    res.json({
      message: "Enrollment removed"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};