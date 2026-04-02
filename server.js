const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crpms'
});

db.connect(err => {
    if (err) {
        console.error(err);
        return;
    }
    console.log('Connected to MySQL database');
});

app.post('/departments', (req, res) => {
    const { departmentName, location } = req.body;
    const sql = "INSERT INTO Departments (departmentName, location) VALUES (?, ?)";
    db.query(sql, [departmentName, location], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Department created" });
    });
});

app.get('/departments', (req, res) => {
    db.query("SELECT * FROM Departments", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.get('/departments/:id', (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM Departments WHERE departmentId=?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
});

app.put('/departments/:id', (req, res) => {
    const { id } = req.params;
    const { departmentName, location } = req.body;
    const sql = "UPDATE Departments SET departmentName=?, location=? WHERE departmentId=?";
    db.query(sql, [departmentName, location, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Department updated" });
    });
});

app.delete('/departments/:id', (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM Departments WHERE departmentId=?", [id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Department deleted" });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});