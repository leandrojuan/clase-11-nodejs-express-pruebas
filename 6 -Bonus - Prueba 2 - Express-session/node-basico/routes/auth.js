import express from 'express';
const router = express.Router();
import { registrarUsuario, validarCredenciales } from '../utils/usuarios.js';

// LOGIN
router.get('/login', (req, res) => {
  if (req.session.usuario) return res.redirect('/');
  res.render('login', { error: null });
});

router.post('/login', (req, res) => {
  const { usuario, password } = req.body;
  const valido = validarCredenciales(usuario, password); 
  if (valido) {
    req.session.usuario = usuario;
    return res.redirect('/');
  }
  res.render('login', { error: 'Usuario o contraseña incorrecta' });
});

// REGISTRO
router.get('/register', (req, res) => {
  if (req.session.usuario) return res.redirect('/');
  res.render('register', { error: null });
});

router.post('/register', (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password || usuario.length < 3 || password.length < 4) {
    return res.render('register', { error: 'Usuario (mín. 3) y contraseña (mín. 4) inválidos' });
  }
  try {
    registrarUsuario(usuario, password);
    req.session.usuario = usuario;
    res.redirect('/');
  } catch (err) {
    res.render('register', { error: err.message });
  }
});

// LOGOUT
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

export default router;