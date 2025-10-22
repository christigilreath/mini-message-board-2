import { addMessageToDB } from "../db/queries.js";

const addMessage = async (req, res) => {
  console.log("inside controller")
    const { message, username } = req.body;
  console.log(`${username}: ${message}`);
  await addMessageToDB(message, username);
  console.log("message added to db");
  res.redirect("/");
};

export default addMessage;
