import * as dotenv from 'dotenv'
import { Client } from "pg";
dotenv.config()

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
text VARCHAR ( 255 ),
username VARCHAR ( 255 ),
added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO messages (text, username)
VALUES 
    ('Hi there!','Amando'),
    ('Hello World!','Charles')

;`;

async function main() {
  console.log("seeding");
  const client = new Client({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
  });
  try {
    await client.connect();
  } catch (err) {
    console.log(err);
  }

  try {
    await client.query(SQL);
  } catch (err) {
    console.log(err);
  }
  await client.end()
  console.log('done')
}

main()