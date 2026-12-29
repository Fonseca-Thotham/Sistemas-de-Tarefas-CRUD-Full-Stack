const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

//require(): importa bibliotecas
//express(): cria o servidor
//app.use(): configura comportamentos

let tarefas = [];
let id = 1;

//tarefas: lista de dados
//id: identificador único

app.get('/', (req, res) => {
  res.send('API do Sistema de Tarefas online');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

//app.get(): rota GET
//req: requisição
//res: resposta

app.post('/tarefas', (req, res) => {
  if (!req.body || typeof req.body.titulo !== 'string' || !req.body.titulo.trim()) {
    return res.status(400).json({ erro: 'Título é obrigatório' });
  }

  const tarefa = {
    id: id++,
    titulo: req.body.titulo,
    concluida: false
  };

  tarefas.push(tarefa);
  res.status(201).json(tarefa);
});

//app.post(): criar dado
//push(): adiciona na lista

app.put('/tarefas/:id', (req, res) => {
  if (!req.body || typeof req.body.titulo !== 'string' || !req.body.titulo.trim()) {
    return res.status(400).json({ erro: 'Título é obrigatório' });
  }

  const tarefa = tarefas.find(t => t.id == req.params.id);

  if (!tarefa) {
    return res.status(404).json({ erro: 'Tarefa não encontrada' });
  }

  tarefa.titulo = req.body.titulo;
  tarefa.concluida = req.body.concluida;

  res.json(tarefa);
});

//app.put(): atualizar
//find(): busca item

app.delete('/tarefas/:id', (req, res) => {
  tarefas = tarefas.filter(t => t.id != req.params.id);
  res.json({ mensagem: 'Tarefa removida' });
});

//app.delete(): remover
//filter(): cria nova lista sem o item

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

//listen(): inicia servidor
