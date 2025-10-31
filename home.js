// home.js (Servidor Principal)
import dotenv from 'dotenv';
dotenv.config(); // Carrega o .env

import express from 'express';
import { createClient } from '@supabase/supabase-js'; // Importe o createClient AQUI
import { createHomeRoutes } from './routes/Home.routes.js'; // Importe a FUNÇÃO

// --- 1. CRIAÇÃO DO CLIENTE SUPABASE ---
// As chaves são lidas AQUI e SÓ AQUI.
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

// Verificação de segurança: se as chaves não existirem, o servidor para.
if (!supabaseUrl || !supabaseKey) {
    console.error('*** ERRO FATAL: SUPABASE_URL ou SUPABASE_SERVICE_KEY não encontradas. ***');
    console.error('Verifique se o seu ficheiro .env está correto e na raiz do projeto.');
    process.exit(1); // Para o servidor
}

// Crie o cliente supabase
const supabase = createClient(supabaseUrl, supabaseKey);
console.log('Cliente Supabase criado com sucesso.'); // Boa notícia!

// --- 2. CONFIGURAÇÃO DO EXPRESS ---
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public')); 

// --- 3. INJEÇÃO DAS ROTAS ---
// Chame a função que importámos e PASSE o cliente supabase
const homeRoutes = createHomeRoutes(supabase);

// Use as rotas que a função devolveu
app.use('/', homeRoutes); 

// --- 4. INICIAR O SERVIDOR ---
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});