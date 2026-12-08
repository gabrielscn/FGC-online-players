# FGC Online Players — TEKKEN 8

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Oxlint](https://img.shields.io/badge/Oxlint-1.81-000000?style=for-the-badge)](https://oxc.rs/)
[![Steam Web API](https://img.shields.io/badge/Steam_Web_API-Live_Data-171A21?style=for-the-badge&logo=steam&logoColor=white)](https://partner.steamgames.com/doc/webapi/ISteamUserStats)

> Minimalist real-time concurrent player tracker for **TEKKEN 8** on Steam, built with React 19 and Vite.

🌎 **Idioma / Language:** [English](README.md) | [Português](README_PT.md)

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Author](#-author)

---

## 💡 About

**FGC Online Players** is a lightweight web application created to monitor live concurrent players in **TEKKEN 8** (`App ID: 1778820`) via the official Steam Web API (`ISteamUserStats/GetNumberOfCurrentPlayers`). Since Steam's endpoint does not expose CORS headers for direct browser requests, the app implements a resilient CORS proxy fallback mechanism with request timeouts and scheduled hourly updates.

---

## ✨ Features

- Live concurrent player count for **TEKKEN 8** on Steam
- Multi-proxy CORS fallback (`allorigins.win` and `corsproxy.io`) with `AbortController` timeout handling
- Automatic hourly refresh with timestamps for last update and next scheduled fetch
- Manual on-demand refresh button with loading and error states
- Localized number and clock formatting (`pt-BR`)

---

## 🛠 Tech Stack

- **Library:** React 19 (`react`, `react-dom`)
- **Build Tool & Dev Server:** Vite 8 (`@vitejs/plugin-react`)
- **Linter:** Oxlint
- **Data Source:** Steam Web API (`ISteamUserStats/GetNumberOfCurrentPlayers/v1`)

---

## 📂 Project Structure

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

## ⚙️ How It Works

1. The client queries `https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=1778820&format=json`.
2. Requests are routed sequentially through fallback CORS proxies with a 10-second timeout (`AbortController`).
3. On success, the player count is displayed and a 1-hour refresh timer is scheduled.

---

## 📋 Prerequisites

- **Node.js** (v20+ recommended)
- **npm** (included with Node.js)
- **Git**

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/gabrielscn/FGC-online-players.git
cd FGC-online-players
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

The application will be available at the local URL shown in your terminal (by default `http://localhost:5173`).

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the production bundle in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs static code analysis with Oxlint |

---

## 👨‍💻 Author

Developed by **Gabriel Soares**

- GitHub: [@gabrielscn](https://github.com/gabrielscn)