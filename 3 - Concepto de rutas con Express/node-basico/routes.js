// Importa el módulo 'express' y crea un enrutador para definir rutas
import express from 'express';
const router = express.Router();

// Define una ruta GET para la página principal ('/')
// Cuando un usuario accede a '/', se enviará una respuesta con el mensaje '¡Hola, mundo!'
router.get('/', (_req, res) => {
    res.send(`¡Hola, desde routes.js!`);
});

// Define una ruta GET para '/about'
// Cuando un usuario accede a '/about', se enviará una respuesta con el mensaje 'Acerca de nosotros'
router.get('/about', (_req, res) => {
    res.send(`<!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <link rel="icon" type="img/png" href="img/logo.png">
                    <title>Node + Express</title>
                    <link rel="stylesheet" href="/css/style.css">
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet">
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
                    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
                </head>
                <body>
                    
                    <nav class="navbar navbar-expand-lg border-bottom border-body">
                        <div class="logoImg">
                        <h2><img src="./img/Cilsa.png" alt="" /></h2>
                        </div>
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item active">
                            <a class="nav-link" href="/" >Inicio <span class="sr-only"></span ></a>
                            </li>
                            <li class="nav-item">
                            <a class="nav-link" href="/about">Acerca de</a>
                            </li>
                            <li class="nav-item">
                            <a class="nav-link" href="/contact">Contacto</a>
                            </li>
                        </ul>
                        </div>
                    </nav>
                        <div class="container text-center">
                            <h1 class="nav-item links color">Acerca de nosotros</h1>
                            
                        </div>
                    </body>
                </html>`);
});

// Define una ruta GET para '/contact'
// Cuando un usuario accede a '/contact', se enviará una respuesta con el mensaje 'Contacto'
router.get('/contact', (_req, res) => {
    res.send(`<!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <link rel="icon" type="img/png" href="img/logo.png">
                    <title>Node + Express</title>
                    <link rel="stylesheet" href="/css/style.css">
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet">
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
                    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
                </head>
                <body>
                    
                    <nav class="navbar navbar-expand-lg border-bottom border-body">
                        <div class="logoImg">
                        <h2><img src="./img/Cilsa.png" alt="" /></h2>
                        </div>
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item active">
                            <a class="nav-link" href="/" >Inicio <span class="sr-only"></span ></a>
                            </li>
                            <li class="nav-item">
                            <a class="nav-link" href="/about">Acerca de</a>
                            </li>
                            <li class="nav-item">
                            <a class="nav-link" href="/contact">Contacto</a>
                            </li>
                        </ul>
                        </div>
                    </nav>
                        <div class="container text-center">
                            <h1 class="nav-item links color">Contacto</h1>
                            
                        </div>
                    </body>
                </html>`);;
});

// Exporta el enrutador para que pueda ser utilizado en otros archivos, como el archivo principal del servidor
export default router;


/*
Sirve a app.js
*/