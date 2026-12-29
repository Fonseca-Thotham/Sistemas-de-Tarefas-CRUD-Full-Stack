# 📝 Sistema de Tarefas — CRUD Full Stack

Aplicação full stack de gerenciamento de tarefas, com front-end em **React** e back-end em **Node.js + Express**, integrados por uma **API REST**. Permite criar, listar, editar e excluir tarefas (CRUD completo) por uma interface web simples e direta.

## 🌐 Deploy

Aplicação publicada na Vercel:

👉 **[sistema-de-tarefas-frontend.vercel.app](https://sistema-de-tarefas-frontend.vercel.app)**

## ✨ Funcionalidades

- ✅ Criar tarefas
- 📋 Listar tarefas
- ✏️ Editar tarefas
- ❌ Excluir tarefas
- 🔄 Comunicação front-end ↔ back-end via API REST (Axios)

## 🛠️ Stack

**Front-end**

- React
- Axios (requisições HTTP)
- CSS

**Back-end**

- Node.js
- Express (API REST)
- CORS

**Deploy**

- Vercel (front-end)

## ▶️ Como rodar localmente

Pré-requisito: Node.js instalado.

```bash
git clone https://github.com/Fonseca-Thotham/Sistemas-de-Tarefas-CRUD-Full-Stack.git
cd Sistemas-de-Tarefas-CRUD-Full-Stack
```

### 1. Back-end (terminal 1)

```bash
cd backend
npm install
node server.js
```

A API ficará disponível em `http://localhost:3001`.

### 2. Front-end (terminal 2)

```bash
cd frontend
npm install
npm start
```

A aplicação abrirá em `http://localhost:3000`.

## 📁 Estrutura do projeto

```text
Sistemas-de-Tarefas-CRUD-Full-Stack/
├── backend/    # API REST em Node.js + Express
└── frontend/   # Interface em React
```

## 👤 Autor

**Matheus Fonseca** — estudante de Ciência da Computação (Descomplica), Brasília/DF

- GitHub: [github.com/Fonseca-Thotham](https://github.com/Fonseca-Thotham)
- LinkedIn: [linkedin.com/in/fonsecamatheuss](https://www.linkedin.com/in/fonsecamatheuss/)
- E-mail: [matheusfonsecade@hotmail.com](mailto:matheusfonsecade@hotmail.com)

## ⚠️ Observação sobre os dados

> As tarefas são armazenadas **em memória** no servidor (em uma lista no `backend/server.js`), sem banco de dados. Por isso, **reiniciar o servidor limpa todas as tarefas cadastradas**.
