
var express = require('express');
var router = express.Router();
var nodemailer = require('nodemailer');

var transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_HOST,
    port: Number(process.env.MAILTRAP_PORT),
    secure: true,
    logger: true,
    debug: true,
    connectionTimeout: 20000,
    greetingTimeout: 20000,
    auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASS
    }
});


// Mostrar el formulario
router.get('/', function(req, res) {
    console.log('ENTRÓ A LA RUTA CONTACTO');
    res.render('contacto', { title: 'Contacto' });
});

// Recibir el formulario y enviar el correo
router.post('/', async function(req, res) {
    var nombre = req.body.nombre;
    var email = req.body.email;
    var asunto = req.body.asunto;
    var mensaje = req.body.mensaje;

    try {
        await transporter.sendMail({
            from: '"Formulario Cervecería" <formulario@cerveceria.local>',
            to: 'pruebas@example.com',
            replyTo: email,
            subject: asunto,
            text: 'Nombre: ' + nombre +
                '\nEmail: ' + email +
                '\nMensaje: ' + mensaje
        });

        res.render('contacto', {
            title: 'Contacto',
            message: '¡Tu mensaje fue enviado correctamente!'
        });

    } catch (error) {
        console.error(error);

        res.status(500).render('contacto', {
            title: 'Contacto',
            message: 'No se pudo enviar el mensaje. Intentá nuevamente.'
        });
    }
});

module.exports = router;
