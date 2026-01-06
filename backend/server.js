const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();  

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'studentsdb'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
});

// Add student
app.post('/students', (req, res) => {
  const { name, email } = req.body;
  const sql = 'INSERT INTO students (name, email) VALUES (?, ?)';
  db.query(sql, [name, email], (err, result) => {
    if (err) throw err;
    res.send({ id: result.insertId, name, email });
  });
});

// Get all students
app.get('/students', (req, res) => {
  const sql = 'SELECT * FROM students';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

// Delete student
app.delete('/students/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM students WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) throw err;
    res.send({ message: 'Student deleted' });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});