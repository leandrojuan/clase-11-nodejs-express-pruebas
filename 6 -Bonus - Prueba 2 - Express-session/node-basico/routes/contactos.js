import express from "express";
const router = express.Router();

router.get('/', (req, res) => {
  const usuario = req.session.usuario || 'Invitado';

  const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Contacto</title>
      <link rel="icon" type="img/png" href="img/logo.png">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Poppins", sans-serif;
        }
        body {
          background: linear-gradient(90deg, #373a3a, #4a7c7a);
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 20px;
        }
        .card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 500px;
          padding: 32px;
          text-align: center;
        }
        h1 {
          color: #39796fff;
          margin-bottom: 20px;
          font-size: 28px;
        }
        p {
          color: #495057;
          margin-bottom: 24px;
          line-height: 1.6;
        }
        .user {
          background: linear-gradient(90deg, #373a3a, #4a7c7a);
          display: inline-block;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 14px;
          color: white;
          margin: 12px 0;
        }
        .btn {
          display: inline-block;
          background: #296965ff;
          color: white;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 12px;
          font-weight: 600;
          transition: background 0.2s;
        }
        .btn-secondary:hover {
          background: #46a9a2ff;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Contacto</h1>
        <p>Gracias por interesarte, <strong>${usuario}</strong>.</p>
        <div class="user">👤 ${usuario}</div>
        <p>Esta página está protegida. Solo los usuarios autenticados pueden verla.</p>
        <a href="/" class="btn btn-secondary">← Volver al inicio</a>
      </div>
    </body>
    </html>
  `;

  res.send(html);
});

export default router;