import db from "../config/db.js";

export const getMaterials = async (req, res) => {
  try {

    const [materials] = await db.query(`
      SELECT
      cl.link_id,
      cl.title,
      cl.link,
    
      c.course_name
      FROM courselink cl
      JOIN courses c
      ON cl.course_id=c.course_id
      ORDER BY cl.link_id DESC
    `);

    res.json(materials);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};

export const addMaterial = async (req, res) => {
  try {

    const {
      course_id,
      title,
      link
    } = req.body;

    await db.query(
      `INSERT INTO courselink
      (course_id,title,link)
      VALUES (?,?,?)`,
      [course_id, title, link]
    );

    res.status(201).json({
      message: "Material added"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};

export const deleteMaterial = async (req, res) => {
  try {

    await db.query(
      "DELETE FROM courselink WHERE link_id=?",
      [req.params.id]
    );

    res.json({
      message: "Material deleted"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error"
    });
  }
};
export const getMaterialsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const [rows] = await db.query(`
      SELECT
        cl.link_id,
        cl.title,
        cl.link,
        cl.course_id,
        c.course_name
      FROM courselink cl
      JOIN courses c ON c.course_id = cl.course_id
      WHERE cl.course_id = ?
      ORDER BY cl.link_id DESC
    `, [courseId]);

    res.json(rows);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
}; 