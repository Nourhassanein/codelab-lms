import db from "../config/db.js";
import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (users.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = users[0];

    if (password !== user.password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    let student_id = null;

    if (user.user_type === "student") {
      const [studentRows] = await db.query(
        "SELECT student_id FROM students WHERE user_id=?",
        [user.user_id]
      );

      if (studentRows.length > 0) {
        student_id = studentRows[0].student_id;
      }
    }

    const token = jwt.sign(
      {
        id: user.user_id,
        type: user.user_type,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      token,
      user: {
        id: user.user_id,
        student_id,
        username: user.username,
        email: user.email,
        type: user.user_type,
      },
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};

export const register = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      full_name,
      phone,
      address
    } = req.body;

    
    const [existing] = await db.query(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const [result] = await db.query(
      `INSERT INTO users (username, email, password, user_type)
       VALUES (?, ?, ?, 'student')`,
      [username, email, password]
    );

    const userId = result.insertId;

    
    await db.query(
      `INSERT INTO students (user_id, full_name, phone, address)
       VALUES (?, ?, ?, ?)`,
      [userId, full_name, phone, address]
    );

    return res.status(201).json({
      message: "User registered successfully"
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server Error" });
  }
};