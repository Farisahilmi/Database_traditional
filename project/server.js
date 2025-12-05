const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const db = new sqlite3.Database('./database.db');

// Buat tabel jika belum ada
db.run(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nama TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE
    )
`);

app.use(express.static('public'));
app.use(express.json());

// Route untuk handle form submission
app.post('/submit', (req, res) => {
    const { nama, email } = req.body;

    db.run(
        'INSERT INTO users (nama, email) VALUES (?, ?)',
        [nama, email],
        function (err) {
            if (err) {
                return res.status(400).json({ 
                    message: 'Gagal menyimpan data', 
                    error: err.message 
                });
            }
            res.json({ 
                message: 'Data berhasil disimpan!', 
                id: this.lastID 
            });
        }
    );
});

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});