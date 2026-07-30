import mysql from 'mysql2/promise';

// Create MySQL connection pool from environment variables
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'madinahusedfurniture_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function testDbConnection(): Promise<boolean> {
  try {
    const connection = await pool.getConnection();
    connection.release();
    console.log('✅ Connected to MySQL Database successfully');
    return true;
  } catch (error) {
    console.warn('⚠️ MySQL DB Not connected or credentials missing in .env. Falling back to local storage sync mode.');
    return false;
  }
}

export default pool;
