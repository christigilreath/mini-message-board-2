
import { validationResult } from "express-validator";
import { addMessageToDB } from "../db/queries.js";

const addMessage = async (req, res) => {
  const errors = validationResult(req)
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array()})
  }
    const { message, username } = req.body;
  console.log(`${username}: ${message}`);
  await addMessageToDB(message, username);
  console.log("message added to db");
  res.redirect("/");
};

export default addMessage;
