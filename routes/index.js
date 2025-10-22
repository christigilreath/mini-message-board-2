import express from "express";
import { getMessages, searchMessages } from "../controllers/index.js";
const indexRouter = express.Router();

indexRouter.get("/",[searchMessages, getMessages]);

export default indexRouter;
