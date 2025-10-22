import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import indexRouter from "./routes/index.js";
import newRouter from "./routes/new.js"
import messageRouter from "./routes/message.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/", indexRouter)
app.use("/new", newRouter)
app.use("/message", messageRouter)

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
