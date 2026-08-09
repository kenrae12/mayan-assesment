const pool = require("../db/pool");


async function getTasks(req, res, next) {
  try {
    const { search = "", filter = "all" } = req.query;

    const conditions = [];
    const values = [];

    if (search.trim() !== "") {
      values.push(`%${search.trim()}%`);
      conditions.push(`title ILIKE $${values.length}`);
    }


    if (filter === "completed") {
      conditions.push("completed = true");
    } else if (filter === "active" || filter === "inactive") {
      conditions.push("completed = false");
    }


    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const { rows } = await pool.query(
      `SELECT * FROM tasks ${whereClause} ORDER BY created_at DESC`,
      values
    );

    res.json(rows);
  } catch (err) {
    next(err);
  }
}


async function createTask(req, res, next) {
  try {
    const { title, description = "" } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const { rows } = await pool.query(
      `INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *`,
      [title.trim(), description]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
}

async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const { rows } = await pool.query(
      `UPDATE tasks
       SET title = $1, description = $2, updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [title.trim(), description ?? "", id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}


async function toggleTask(req, res, next) {
  try {
    const { id } = req.params;

    const { rows } = await pool.query(
      `UPDATE tasks
       SET completed = NOT completed, updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}


async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;

    const { rows } = await pool.query(
      `DELETE FROM tasks WHERE id = $1 RETURNING id`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
};
