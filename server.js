import express from "express";
import chalk from "chalk";
import { WebSocketServer } from "ws";
import cors from "cors";
import http from "http";

import "./bootstrap/app.js";
import webRoutes from "./routes/web.js";
import AlunoModel from "./app/Models/AlunoModel.js";
import ProfessorModel from "./app/Models/ProfessorModel.js";

const app = express();
const server = http.createServer(app);

// Configurar CORS
app.use(cors());

// Configurar EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Rotas EJS
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/alunos', async (req, res) => {
  const alunos = await AlunoModel.findAll();
  res.render('alunos', { alunos });
});

app.get('/professores', async (req, res) => {
  const professores = await ProfessorModel.findAll();
  res.render('professores', { professores });
});

app.use("/", webRoutes);

// Configurar WebSocket
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws) => {
  console.log(chalk.blue('Cliente WebSocket conectado'));
  
  ws.send(JSON.stringify({ type: 'connection', data: 'Conectado ao servidor' }));

  ws.on('message', (message) => {
    console.log(chalk.yellow('Mensagem recebida:'), message.toString());
    
    // Broadcast para todos os clientes
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({ type: 'broadcast', data: message.toString() }));
      }
    });
  });

  ws.on('close', () => {
    console.log(chalk.red('Cliente WebSocket desconectado'));
  });
});

console.log(process.env.IS_CONTAINER);

const webPort = process.env.PORT || 3000;
const nodePort = process.env.NODE_PORT || webPort;

server.listen(nodePort, () => {
  console.log(chalk.green(`Servidor: http://localhost:${webPort}`));
  console.log(chalk.blue(`WebSocket: ws://localhost:${webPort}/ws`));
});
