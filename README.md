# 🎮 Pokédex App — Full Stack

Aplicação full stack de busca de Pokémon, desenvolvida com **React** no frontend e **Node.js + Express** no backend. O backend consome a [PokéAPI](https://pokeapi.co/) e retorna os dados formatados para o frontend exibir em cards interativos.

---

## 🛠️ Tecnologias

**Frontend:**
- React (Vite)
- Axios
- Tailwind CSS
- Hooks: `useState`, `useEffect`
- Componentização (`PokemonCard`)

**Backend:**
- Node.js
- Express
- Axios (consumo da PokéAPI)
- CORS

---

## ⚙️ Funcionalidades

- Busca de Pokémon por **nome ou ID**
- Exibição de card com imagem oficial, tipos, habilidades, peso e altura
- Descrição da espécie (flavor text da PokéAPI)
- Feedback de loading e erro ao usuário
- Busca automática ao iniciar (padrão: Pikachu)

---

## 📁 Estrutura

```
projetopokemon/
├── backend/
│   ├── server.js        # API Express + integração PokéAPI
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx      # Componente principal com lógica de busca
    │   └── components/
    │       └── PokemonCard.jsx
    └── index.html
```

---

## 🚀 Como Rodar

**Backend:**
```bash
cd backend
npm install
node server.js
# Servidor rodando em http://localhost:5001
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## 📚 Contexto

Projeto desenvolvido para praticar integração **frontend ↔ backend**, consumo de **API REST externa** e componentização com **React**.
