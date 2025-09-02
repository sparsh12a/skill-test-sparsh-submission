const { Pool } = require('pg');
const { env } = require('./env');

const db = new Pool({
  connectionString: env.DATABASE_URL,
});

const testDbConnection = async () => {
  try {
    const client = await db.connect();
    console.log('Database connected successfully');
    client.release();
    return true;
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
};

module.exports = {
  db,
  testDbConnection
};