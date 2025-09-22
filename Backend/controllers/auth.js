import bcrypt from 'bcrypt';
import { Router } from 'express';
import User from '../models/User.js';
import createHttpError from 'http-errors';
import { htmlToText } from 'html-to-text';
import mailer from '../helpers/mailer.js';
import { generateJWT } from '../helpers/jwt.js';

const router = Router();

// http://localhost:5714/verifyEmail?token=fasfldskjòkjdsfjòalkdfjòadkfjjaòdfaòkdfj
router.post('/register', async (request, response, next) => {
    // {
    //     "name": "Giovedino",
    //     "email": "asdf@asdf.asdf",
    //     "password": "adsf"
    // }

    const body = request.body;

    // verificare se l'utente esiste già
    const user = await User.findOne({ email: body.email.toLowerCase() });

    if (user) return next(createHttpError.Conflict('Email già usata'));

    // hashare la password
    const hash = await bcrypt.hash(body.password, 10);

    const insertedUser = await User.create({ ...body, password: hash });

    response.send({ message: 'success' });

    const htmlContent = `
        Benvenuto a bordo, divertiti a cucinare
        <br>
        <a href="http://localhost:5471/login">Accedi da qui</a>
    `;

    await mailer.sendMail({
        from: {
            name: 'Epizafferano',
            address: 'admin@epizafferano.com',
        },
        to: insertedUser.email,
        subject: 'Benvenuto',
        text: htmlToText(htmlContent),
        html: htmlContent,
    });
});

router.post('/verify', async (request, response, next) => {
    // token
    // cercare il token nel database
    // se lo torvate attivate l'utente associato
    // e completate la registrazione
});

router.post('/login', async (request, response, next) => {
    // {
    //     "email": "asdf@asdf.asdf",
    //     "password": "adsf"
    // }

    const body = request.body;

    // cerchiamo l'utente con la mail
    const user = await User.findOne({ email: body.email.toLowerCase() }).select(
        '+password'
    );

    // se non lo troviamo -> errore
    if (!user)
        return next(createHttpError.Unauthorized('Credenziali sbagliate'));

    // se lo troviamo
    // verifichiamo la password
    if (!(await bcrypt.compare(body.password, user.password)))
        return next(createHttpError.Unauthorized('Credenziali sbagliate'));

    // generare il token da usare in tutte le richieste future
    // Authorization: Bearer il-nostro-token
    const token = await generateJWT({ userId: user._id });

    response.send({ token });
});

router.get(
    '/login-google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
    '/callback-google',
    passport.authenticate('google', { session: false }),
    (request, response, next) => {
        response.redirect(
            process.env.FRONTEND_HOST + '/login?jwt=' + request.author.jwt
        );
    }
);

export default router;
