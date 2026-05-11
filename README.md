# Gerenciador de Tarefas — Frontend

Interface web para o [Gerenciador de Tarefas API](https://github.com/MariMedeirus/gerenciador-de-tarefas-api), desenvolvida em React com Vite.

## Tecnologias

- React 19
- Vite
- JavaScript

## Pré-requisitos

- [Node.js 20.19+](https://nodejs.org)
- API do Gerenciador de Tarefas rodando localmente

## Como rodar

1. Clone o repositório
2. Instale as dependências:
```bash
npm install
```

3. Certifique-se de que a API está rodando em `https://localhost:7170`

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse `http://localhost:5173` no navegador

## Funcionalidades

- Listar todas as tarefas ordenadas por prioridade e status
- Visualizar tarefas em atraso
- Criar nova tarefa via modal
- Editar tarefa existente
- Remover tarefa com confirmação
- Marcar tarefa como concluída

## Configuração da API

A URL da API está definida no topo do arquivo `src/App.jsx`:

```js
const API_URL = "https://localhost:7170/api/Tarefa";
```

Altere essa URL caso a API esteja rodando em uma porta diferente.

---

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.