import pool from "./pool.js";

const getDBMessages = async () => {
  const { rows } = await pool.query("SELECT * FROM messages");
  // console.log(rows)
  return rows;
};

const filterDBMessages = async (searchQuery) => {
  const { rows } = await pool.query(
    "SELECT * FROM messages WHERE LOWER(text) LIKE LOWER($1)",
    [`%${searchQuery}%`]
  );
  return rows;
};

const addMessageToDB = async (message, username) => {
  console.log("inside query");
  await pool.query("INSERT INTO messages (text, username) VALUES ($1,$2);", [
    message,
    username,
  ]);
};

const findMessage = async (messageId) => {
  const {rows} = await pool.query("SELECT * FROM messages WHERE id=($1)", [
    messageId,
  ]);
  return rows[0];
};

export { getDBMessages, filterDBMessages, addMessageToDB, findMessage };
