import express from "express";
const app = express();
import path from "path";
import { fileURLToPath } from 'url';
import dotenv from "dotenv";
import indexRouter from "./routes/index.js";
import acercaRouter from "./routes/acerca.js";
import contactoRouter from "./routes/contactos.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


dotenv.config();

// Middleware 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use("/", indexRouter);
app.use("/acerca", acercaRouter);
app.use("/contactos", contactoRouter);

app.listen(3000, () => {
    console.log(`Servidor corriendo en el puerto 3000`)
});