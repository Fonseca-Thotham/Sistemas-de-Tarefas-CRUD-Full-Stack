# Sistema de Tarefas

Um CRUD de tarefas que fiz para juntar as peças do que eu vinha estudando: front-end em React conversando com uma API em Node/Express. Dá para criar, listar, editar e excluir tarefas pela interface, e cada ação passa pela API REST de verdade — nada de estado só no navegador.

**Testar online:** https://sistema-de-tarefas-frontend.vercel.app

## Por que fiz esse projeto

Depois de estudar React e Node separados, eu queria um projeto em que os dois lados precisassem um do outro. Lista de tarefas é o exemplo clássico, mas foi justamente por ser simples que consegui focar no que importava: como o front chama a API, como o back valida o que recebe e o que acontece quando algo dá errado no meio do caminho.

Coisas que esse projeto me ensinou:

- Separar responsabilidades: o React cuida da tela, o Express cuida das regras, e os dois só se falam por JSON.
- Validação importa dos dois lados. Tarefa sem título não entra — a API responde `400` em vez de salvar lixo.
- Teste automatizado não é enfeite: troquei o teste padrão que vem com o Create React App por um teste de verdade da tela de tarefas.

## Uma limitação conhecida

As tarefas ficam **em memória** no servidor, numa lista dentro do `backend/server.js`. Ou seja: reiniciou o servidor, a lista zera. Foi uma escolha consciente para manter o projeto simples nesta etapa — o próximo passo natural é ligar um banco de dados (SQLite ou PostgreSQL), que já está no meu plano de estudos.

## Tecnologias

Front-end em React com Axios para as requisições e CSS puro. Back-end em Node.js com Express e CORS. Deploy do front na Vercel.

## Rodando localmente

Pré-requisito: Node.js instalado. São dois terminais, um para cada lado:

```bash
git clone https://github.com/Fonseca-Thotham/Sistemas-de-Tarefas-CRUD-Full-Stack.git
cd Sistemas-de-Tarefas-CRUD-Full-Stack
```

Terminal 1, o back-end (sobe em `http://localhost:3001`):

```bash
cd backend
npm install
node server.js
```

Terminal 2, o front-end (abre em `http://localhost:3000`):

```bash
cd frontend
npm install
npm start
```

## Estrutura

```text
Sistemas-de-Tarefas-CRUD-Full-Stack/
├── backend/    # API REST em Node.js + Express
└── frontend/   # Interface em React
```

## Autor

Matheus Fonseca, estudante de Ciência da Computação em Brasília/DF, buscando primeira oportunidade em tecnologia.

[GitHub](https://github.com/Fonseca-Thotham) · [LinkedIn](https://www.linkedin.com/in/fonsecamatheuss/)
