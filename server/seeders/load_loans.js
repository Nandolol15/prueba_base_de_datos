import fs from 'fs'; 
import path from 'path';
import csv from'csv-parser';
import { pool } from "../conexion.js"

export async function loadLoansToDatabase() {

    const roudFile = path.resolve('server/data/03_loans.csv')
    const loans = [];

    return new Promise ((resolve, reject) => {
        fs.createReadStream(roudFile)
        .pipe(csv())
        .on('data', (fila)=>{
        loans.push([
            fila.id_loan,
            fila.id_user,
            fila.isbn,
            fila.loan_date,
            fila.return_date,
            fila.status
        ])
        })
        .on('end', async () => {
        try {
            const sql = 'INSERT INTO loans (id_loan, id_user, isbn, loan_date, return_date, status) VALUES ?';
            const [result] = await pool.query(sql, [loans]);

            console.log(`✅ Inserted ${result.affectedRows} loan(s).`);
            resolve(); // Successfully finished
        } catch (error) {
            console.error('❌ Error inserting loans:', error.message);
            reject(error);
        }
        })
        .on('error', async () => {
        console.error('Error al leer el archivo CSV de loans', error.message)
        reject(err);
        });
    })
}