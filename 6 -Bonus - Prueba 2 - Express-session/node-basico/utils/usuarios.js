import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RUTA_USUARIOS = path.join(__dirname, '..', 'data', 'usuarios.json');

// Asegurarse de que el archivo de usuarios exista
if (!fs.existsSync(path.dirname(RUTA_USUARIOS))) {
  fs.mkdirSync(path.dirname(RUTA_USUARIOS), { recursive: true });
}
if (!fs.existsSync(RUTA_USUARIOS)) {
  fs.writeFileSync(RUTA_USUARIOS, JSON.stringify([]));
}

// Funciones para manejar usuarios
const obtenerUsuarios = () => {
  const data = fs.readFileSync(RUTA_USUARIOS, 'utf8');
  return JSON.parse(data);
};

// Guarda la lista completa de usuarios en el archivo
const guardarUsuarios = (usuarios) => {
  fs.writeFileSync(RUTA_USUARIOS, JSON.stringify(usuarios, null, 2));
};

// Busca un usuario por su nombre de usuario
const buscarPorUsuario = (nombre) => {
  return obtenerUsuarios().find(u => u.usuario === nombre);
};

// Registra un nuevo usuario
const registrarUsuario = (usuario, password) => {
  if (buscarPorUsuario(usuario)) {
    throw new Error('El nombre de usuario ya existe');
  }
  const usuarios = obtenerUsuarios();
  usuarios.push({ usuario, password }); 
  guardarUsuarios(usuarios);
  return { usuario };
};

// Valida las credenciales de un usuario
const validarCredenciales = (usuario, password) => {
  const user = buscarPorUsuario(usuario);
  if (!user) return false;
  return user.password === password; 
};

export {
  obtenerUsuarios,
  buscarPorUsuario,
  registrarUsuario,
  validarCredenciales
};