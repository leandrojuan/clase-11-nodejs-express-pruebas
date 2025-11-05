import express from "express";
import nodemailer from "nodemailer";
import dotenv from 'dotenv';
import process from 'process';
dotenv.config();
const router = express.Router();

router.get("/", function (req,res) {
    res.render("contactos");
});

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

 const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  
    const mailOptions = {
      from: "leandrojuan88@gmail.com",
      to: email,
      subject: name,
      text: `
      Nombre y Apellido: ${name}. <br>
      Mensaje: ${message}`,
      html: `Nombre y Apellido: ${name}. <br>
      Mensaje: ${message}`,
    };
  
    
      try {
        const sendMail = await transport.sendMail(mailOptions)
        let statusMessage = ""
        if(sendMail.rejected.lenght) {
          statusMessage = " * -  No pudimos enviar el Email. Intente mas tarde  - * "
        } else {
          statusMessage = " * -  Gracias. En breve te lo comunicaremos  - * "
        }
        res.render("contactos", {statusMessage})
      } catch(error) {
        console.error(error);
        res.render("contactos", {statusMessage: "Servidor fuera de servicio"})
      }
});

export default router;