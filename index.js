const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_kampus'
});

db.connect(err => {
    if (err) throw err;
    console.log('Database connected!');
});

app.get('/mahasiswa', (req, res) => {
    db.query('SELECT * FROM mahasiswa', (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.post('/mahasiswa', (req, res) => {
    const { nama, nim } = req.body;
    db.query(
        'INSERT INTO mahasiswa (nama, nim) VALUES (?, ?)',
        [nama, nim],
        (err, result) => {
            if (err) throw err;
            res.json({ message: 'Data berhasil ditambahkan' });
        }
    );
});

app.listen(3000, () => {
    console.log('Server jalan di port 3000');
});