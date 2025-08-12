import fs from 'fs'; 
import path from 'path';
import csv from'csv-parser';
import { pool } from "../conexion.js"

export async function loadBooksToDatabase() {

    const roudFile = path.resolve('server/data/02_books.csv')
    const books = [];

    return new Promise ((resolve, reject) => {
        fs.createReadStream(roudFile)
        .pipe(csv())
        .on('data', (fila)=>{
        books.push([
            fila.isbn,
            fila.title.trim(),
            fila.year_of_publication,
            fila.author
        ])
        })
        .on('end', async () => {
        try {
            const sql = 'INSERT INTO books (isbn,title,year_of_publication,author) VALUES ?';
            const [result] = await pool.query(sql, [books]);

            console.log(`✅ Inserted ${result.affectedRows} book(s).`);
            resolve(); // Successfully finished
        } catch (error) {
            console.error('❌ Error inserting books:', error.message);
            reject(error);
        }
        })
        .on('error', async () => {
        console.error('Error al leer el archivo CSV de books', error.message)
        reject(err);
        });
    })
}