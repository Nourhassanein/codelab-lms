import db from "../config/db.js";

export const getCourses = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM courses ORDER BY course_id DESC"
    );

    res.json(rows);

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message
    });
  }
};

export const getCourseById = async (req, res) => {
  try {

    const [rows] = await db.query(
      "SELECT * FROM courses WHERE course_id=?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Course not found"
      });
    }

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

export const addCourse = async (req, res) => {
  try {

    const {
      course_name,
      description,
      hours,
      lesson,
      price,
      discount,
      status
    } = req.body;

    const image = req.file
      ? req.file.filename
      : "";

    const [result] = await db.query(
      `INSERT INTO courses
      (
        course_name,
        description,
        hours,
        lesson,
        price,
        discount,
        image,
        status
      )
      VALUES (?,?,?,?,?,?,?,?)`,
      [
        course_name,
        description,
        hours,
        lesson,
        price,
        discount,
        image,
        status
      ]
    );

    res.status(201).json({
      message: "Course added",
      id: result.insertId
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message
    });
  }
};

export const updateCourse = async (req, res) => {
  try {

    const {
      course_name,
      description,
      hours,
      lesson,
      price,
      discount,
      status
    } = req.body;

    let query = `
      UPDATE courses
      SET
      course_name=?,
      description=?,
      hours=?,
      lesson=?,
      price=?,
      discount=?,
      status=?
    `;

    let params = [
      course_name,
      description,
      hours,
      lesson,
      price,
      discount,
      status
    ];

    if (req.file) {
      query += ", image=?";
      params.push(req.file.filename);
    }

    query += " WHERE course_id=?";
    params.push(req.params.id);

    await db.query(query, params);

    res.json({
      message: "Course updated"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message
    });
  }
};

export const deleteCourse = async (req, res) => {
  try {

    await db.query(
      "DELETE FROM courses WHERE course_id=?",
      [req.params.id]
    );

    res.json({
      message: "Course deleted"
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
};