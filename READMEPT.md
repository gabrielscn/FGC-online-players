# FGC Online Players — TEKKEN 8

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Oxlint](https://img.shields.io/badge/Oxlint-1.81-000000?style=for-the-badge)](https://oxc.rs/)
[![Steam Web API](https://img.shields.io/badge/Steam_Web_API-Live_Data-171A21?style=for-the-badge&logo=steam&logoColor=white)](https://partner.steamgames.com/doc/webapi/ISteamUserStats)

> Monitor minimalista de jogadores simultâneos em tempo real para **TEKKEN 8** na Steam, desenvolvido com React 19 e Vite.

🌎 **Idioma / Language:** [English](README.md) | [Português](README_PT.md)

---

## 📋 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Como Funciona](#-como-funciona)
- [Pré-requisitos](#-pré-requisitos)
- [Como Executar](#-como-executar)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Autor](#-autor)

---

## 💡 Sobre o Projeto

O **FGC Online Players** é uma aplicação web leve criada para acompanhar a contagem de jogadores simultâneos em **TEKKEN 8** (`App ID: 1778820`) por meio da API oficial da Steam (`ISteamUserStats/GetNumberOfCurrentPlayers`). Como o endpoint da Steam não retorna cabeçalhos CORS para chamadas diretas no navegador, o projeto implementa um mecanismo resiliente de fallback entre proxies CORS, com controle de timeout e atualização automática agendada.

---

## ✨ Funcionalidades

- Exibição em tempo real de jogadores simultâneos de **TEKKEN 8** na Steam
- Fallback automático entre múltiplos proxies CORS (`allorigins.win` e `corsproxy.io`) com timeout via `AbortController`
- Atualização automática a cada 1 hora, exibindo o horário da última coleta e da próxima atualização
- Botão para atualização manual sob demanda com estados de carregamento e erro
- Formatação numérica e de horário localizada para `pt-BR`

---

## 🛠 Tecnologias Utilizadas

- **Biblioteca:** React 19 (`react`, `react-dom`)
- **Build e Servidor de Desenvolvimento:** Vite 8 (`@vitejs/plugin-react`)
- **Linter:** Oxlint
- **Fonte de Dados:** Steam Web API (`ISteamUserStats/GetNumberOfCurrentPlayers/v1`)

---

## 📂 Estrutura do Projeto

```text
FGC-online-players/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .oxlintrc.json
├── index.html
├── package.json
└── vite.config.js
```

---

## ⚙️ Como Funciona

1. A aplicação consulta `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=1778820&format=json`.
2. As requisições passam sequencialmente por proxies CORS de contingência com timeout de 10 segundos (`AbortController`).
3. Em caso de sucesso, a contagem é exibida na tela e um temporizador agenda a próxima verificação em 1 hora.

---

## 📋 Pré-requisitos

- **Node.js** (v20+ recomendado)
- **npm** (incluído com o Node.js)
- **Git**

---

## 🚀 Como Executar

### 1. Clone o repositório

```bash
git clone https://github.com/gabrielscn/FGC-online-players.git
cd FGC-online-players
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação ficará disponível no endereço local exibido no terminal (por padrão `http://localhost:5173`).

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite |
| `npm run build` | Gera o bundle otimizado de produção em `dist/` |
| `npm run preview` | Visualiza localmente o build de produção |
| `npm run lint` | Executa a análise estática de código com Oxlint |

---

## 👨‍💻 Autor

Desenvolvido por **Gabriel Soares**

- GitHub: [@gabrielscn](https://github.com/gabrielscn)