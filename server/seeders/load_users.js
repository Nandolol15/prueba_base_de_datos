import fs from 'fs'; 
import path from 'path';
import csv from'csv-parser';
import { pool } from "../conexion.js"

export async function loadUsersToDatabase() {

    const roudFile = path.resolve('server/data/01_users.csv')
    const users = [];

    return new Promise ((resolve, reject) => {
        fs.createReadStream(roudFile)
        .pipe(csv())
        .on('data', (fila)=>{
        users.push([
            fila.id_user,
            fila.fullname,
            fila.document_id,
            fila.email,
            fila.phone
        ])
        })
        .on('end', async () => {
        try {
            const sql = 'INSERT INTO users (id_user, fullname, document_id, email, phone) VALUES ?';
            const [result] = await pool.query(sql, [users]);

            console.log(`✅ Inserted ${result.affectedRows} user(s).`);
            resolve(); // Successfully finished
        } catch (error) {
            console.error('❌ Error inserting users:', error.message);
            reject(error);
        }
        })
        .on('error', async () => {
        console.error('Error al leer el archivo CSV de users', error.message)
        reject(err);
        });
    })
}