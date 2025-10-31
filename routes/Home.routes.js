// routes/Home.routes.js
import express from 'express';

export function createHomeRoutes(supabase) {
    const router = express.Router();

    // ================== ADICIONE ISTO ==================
    // Rota principal: redireciona para a /home
    router.get('/', (req, res) => {
        res.redirect('/home');
    });
    // ===================================================

    // A sua rota /home (como estava)
    router.get('/home', async (req, res) => {
        try {
            // ... (toda a sua lógica do supabase) ...
            res.render('home', { /* ...dados... */ });
        } catch (error) {
            // ... (o seu catch) ...
        }
    });

    return router;
}