import express from "express";
import session from "express-session";
const app = express();
import path from "path";
import { fileURLToPath } from 'url';
import process from "process";
import indexRoutes from './routes/index.js';
import contactosRoutes from './routes/contactos.js';
import authRoutes from './routes/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware de sesión
// express-session para manejar sesiones de usuario, importante para autenticación.
app.use(session({
  secret: 'mi_secreto_super_seguro_2025',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // true solo con HTTPS
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Middleware
app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  next();
});

const requiereLogin = (req, res, next) => {
  if (req.session.usuario) {
    return next();
  }
  res.redirect('/login');
};

app.use('/', indexRoutes);
app.use('/contactos', requiereLogin, contactosRoutes);
app.use('/', authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});