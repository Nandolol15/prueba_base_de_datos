import cors from "cors";
import express from "express";
import { pool } from "./conexion.js";

const app = express();
app.use(cors());
app.use(express.json());

// 1. Obtener todos los préstamos
app.get('/loans', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                l.id_loan,
                l.loan_date,
                l.return_date,
                l.status,
                u.fullname AS user,
                b.isbn,
                b.title AS book
            FROM loans l
            LEFT JOIN users u ON l.id_user = u.id_user
            LEFT JOIN books b ON l.isbn = b.isbn
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 2. Obtener un préstamo por ID
app.get('/loans/:id_loan', async (req, res) => {
    try {
        const { id_loan } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                l.id_loan,
                l.loan_date,
                l.return_date,
                l.status,
                u.fullname AS user,
                b.isbn,
                b.title AS book
            FROM loans l
            LEFT JOIN users u ON l.id_user = u.id_user
            LEFT JOIN books b ON l.isbn = b.isbn
            WHERE l.id_loan = ?
        `, [id_loan]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 3. Crear un préstamo
app.post('/loans', async (req, res) => {
    try {
        const { id_user, isbn, loan_date, return_date, status } = req.body;
        const query = `
            INSERT INTO loans (id_user, isbn, loan_date, return_date, status)
            VALUES (?, ?, ?, ?, ?)
        `;
        await pool.query(query, [id_user, isbn, loan_date, return_date, status]);
        res.status(201).json({ message: "Loan created successfully" });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 4. Actualizar un préstamo
app.put('/loans/:id_loan', async (req, res) => {
    try {
        const { id_loan } = req.params;
        const { id_user, isbn, loan_date, return_date, status } = req.body;
        const query = `
            UPDATE loans SET 
                id_user = ?,
                isbn = ?,
                loan_date = ?,
                return_date = ?,
                status = ?
            WHERE id_loan = ?
        `;
        const [result] = await pool.query(query, [id_user, isbn, loan_date, return_date, status, id_loan]);
        if (result.affectedRows !== 0) {
            res.json({ message: "Loan updated successfully" });
        }
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 5. Eliminar un préstamo
app.delete('/loans/:id_loan', async (req, res) => {
    try {
        const { id_loan } = req.params;
        const query = `DELETE FROM loans WHERE id_loan = ?`;
        const [result] = await pool.query(query, [id_loan]);
        if (result.affectedRows !== 0) {
            res.json({ message: "Loan deleted successfully" });
        }
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 6. Todos los préstamos de un usuario
app.get('/loans/user/:id_user', async (req, res) => {
    try {
        const { id_user } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                l.id_loan,
                l.loan_date,
                l.return_date,
                l.status,
                b.isbn,
                b.title AS book
            FROM loans l
            LEFT JOIN books b ON l.isbn = b.isbn
            WHERE l.id_user = ?
        `, [id_user]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 7. Top 5 libros más prestados
app.get('/books/most-loaned', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                b.isbn,
                b.title,
                COUNT(l.id_loan) AS total_loans
            FROM loans l
            LEFT JOIN books b ON l.isbn = b.isbn
            GROUP BY b.isbn, b.title
            ORDER BY total_loans DESC
            LIMIT 5
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 8. Usuarios con préstamos atrasados
app.get('/users/with-delays', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT DISTINCT
                u.id_user,
                u.fullname
            FROM loans l
            LEFT JOIN users u ON l.id_user = u.id_user
            WHERE l.status = 'delayed'
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 9. Préstamos activos
app.get('/loans/active', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                l.id_loan,
                l.loan_date,
                l.return_date,
                l.status,
                u.fullname AS user,
                b.title AS book
            FROM loans l
            LEFT JOIN users u ON l.id_user = u.id_user
            LEFT JOIN books b ON l.isbn = b.isbn
            WHERE l.status = 'active'
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// 10. Historial de un libro por ISBN
app.get('/loans/history/:isbn', async (req, res) => {
    try {
        const { isbn } = req.params;
        const [rows] = await pool.query(`
            SELECT 
                l.id_loan,
                l.loan_date,
                l.return_date,
                l.status,
                u.fullname AS user
            FROM loans l
            LEFT JOIN users u ON l.id_user = u.id_user
            WHERE l.isbn = ?
            ORDER BY l.loan_date DESC
        `, [isbn]);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Inicio del servidor
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
