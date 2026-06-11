const db = require('./utils/db');

async function test() {
  try {
    const [rows] = await db.execute('SELECT 1 + 1 AS result');
    console.log('Database Connection Success:', rows);
    process.exit(0);
  } catch (err) {
    console.error('Database Connection Error:', err);
    process.exit(1);
  }
}

test();
