import mysql from "mysql2/promise"

export const pool = mysql.createPool({
    host:"localhost",
    database:"practica_prueba_de_desenpenio",
    port:"3306",
    user:"root",
    password:"nandolol",
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit:0
});


async function testDatabaseConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Successful database connection');
        connection.release();
    } catch (error) {
        console.error('❌ Error connecting to the database:', error.message);
    }
}
testDatabaseConnection()