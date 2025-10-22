import express from "express";
import renderMessage from "../controllers/message.js";

const messageRouter = express.Router();

messageRouter.get("/:id", renderMessage);

export default messageRouter;
