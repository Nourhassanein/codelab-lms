import db from "../config/db.js";

export const getStudents = async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
        s.student_id,
        s.full_name,
        s.phone,
        s.address,
        u.user_id,
        u.username,
        u.email,
        u.user_type
      FROM students s
      JOIN users u
      ON s.user_id = u.user_id
      ORDER BY s.student_id DESC
    `);

    res.json(rows);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

export const getStudentById = async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
        s.student_id,
        s.full_name,
        s.phone,
        s.address,
        u.user_id,
        u.username,
        u.email
      FROM students s
      JOIN users u
      ON s.user_id = u.user_id
      WHERE s.student_id = ?
    `, [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


export const addStudent = async (req, res) => {
  try {

    const {
      username,
      email,
      password,
      full_name,
      phone,
      address
    } = req.body;

    // CREATE USER
    const [userResult] = await db.query(`
      INSERT INTO users
      (
        username,
        email,
        password,
        user_type
      )
      VALUES (?, ?, ?, 'student')
    `, [
      username,
      email,
      password
    ]);

    const userId = userResult.insertId;

    // CREATE STUDENT
    const [studentResult] = await db.query(`
      INSERT INTO students
      (
        user_id,
        full_name,
        phone,
        address
      )
      VALUES (?, ?, ?, ?)
    `, [
      userId,
      full_name,
      phone,
      address
    ]);

    res.status(201).json({
      message: "Student added successfully",
      student_id: studentResult.insertId
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


export const updateStudent = async (req, res) => {
  try {

    const {
      username,
      email,
      password,
      full_name,
      phone,
      address
    } = req.body;

    const [studentRows] = await db.query(
      "SELECT user_id FROM students WHERE student_id=?",
      [req.params.id]
    );

    if (studentRows.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    const userId = studentRows[0].user_id;

    await db.query(`
      UPDATE users
      SET
      username=?,
      email=?,
      password=?
      WHERE user_id=?
    `, [
      username,
      email,
      password,
      userId
    ]);

    await db.query(`
      UPDATE students
      SET
      full_name=?,
      phone=?,
      address=?
      WHERE student_id=?
    `, [
      full_name,
      phone,
      address,
      req.params.id
    ]);

    res.json({
      message: "Student updated successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


export const deleteStudent = async (req, res) => {
  try {

    const [studentRows] = await db.query(
      "SELECT user_id FROM students WHERE student_id=?",
      [req.params.id]
    );

    if (studentRows.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    const userId = studentRows[0].user_id;

    
    await db.query(
      "DELETE FROM registrations WHERE student_id=?",
      [req.params.id]
    );

    
    await db.query(
      "DELETE FROM students WHERE student_id=?",
      [req.params.id]
    );

   
    await db.query(
      "DELETE FROM users WHERE user_id=?",
      [userId]
    );

    res.json({
      message: "Student deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};
export const getMyCourses = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(`
      SELECT
        c.course_id,
        c.course_name,
        c.description,
        c.hours,
        c.lesson,
        c.image,
        r.payment_status,
        r.register_date
      FROM registrations r
      JOIN courses c ON c.course_id = r.course_id
      WHERE r.student_id = ?
      ORDER BY r.register_id DESC
    `, [id]);

    res.json(rows);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};