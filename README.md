<div align="center">
  <img src="src/assets/tablawy-logo.png" alt="Tablawy Logo" width="150"/>
  <h1>GitStats - Professional GitHub Analytics</h1>
  <p>
    A modern, data-driven dashboard that visualizes GitHub user profiles, repositories, and coding habits. Built with React, Vite, GraphQL, and Apollo Client.
  </p>
</div>

<div align="center">

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![GraphQL](https://img.shields.io/badge/-GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Apollo-Client](https://img.shields.io/badge/Apollo%20Client-311C87?style=for-the-badge&logo=apollo-graphql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcn-ui&logoColor=white)

</div>

---

## 🚀 Project Overview

**GitStats** transforms raw GitHub data into a beautiful, actionable dashboard. It is designed for recruiters, engineering managers, and developers who need a quick, visual summary of a GitHub profile.

### ✨ Key Features

*   **📊 Smart Dashboard**: A responsive grid layout that organizes data into logical sections (Profile, Stats, Charts, Repos).
*   **📈 Advanced Visualization**:
    *   **Language Distribution**: Interactive Pie Chart showing top languages.
    *   **Popular Repos**: Horizontal Bar Chart highlighting most-starred projects.
    *   **Engagement**: Vertical Bar Chart for most-forked repositories.
*   **🧠 Smart Search**:
    *   Remembers your **Recent Searches** for quick access.
    *   Instant "Clear" functionality.
*   **🎨 Professional UI**:
    *   **"Slate & Indigo" Theme**: A clean, enterprise-grade color palette.
    *   **Sticky Header**: Glassmorphism effect for a modern feel.
    *   **Loading Skeletons**: Smooth UI transitions without layout shifts.
*   **⚡ High Performance**: Powered by Apollo Client caching and GraphQL efficient data fetching.

---

## ⚙️ Architecture & Tech Stack

This project uses a modern stack to ensure performance, type safety, and maintainability.

### 1. The Data Layer: GraphQL & Apollo
Instead of multiple REST API calls, we use **GraphQL** to fetch all required data (User Profile + Repositories + Languages) in a **single request**.
*   **Apollo Client** manages the connection, caching, and state.
*   **Custom Hook (`useUser`)** abstracts the data fetching logic, keeping components clean.

### 2. The UI Layer: React & Tailwind
*   **Component-Based**: Modular components (`UserCard`, `StatsContainer`, `RepoList`) make the code easy to maintain.
*   **Shadcn UI**: We use accessible primitives (Cards, Buttons, Inputs) styled with Tailwind CSS for a consistent look.
*   **Recharts**: A composable charting library used for all data visualizations.

### 3. State Management
*   **Local State**: React `useState` handles form inputs and UI toggles.
*   **Persistent State**: `localStorage` is used to save and retrieve "Recent Searches".
*   **Server State**: Apollo Client handles caching server data.

---

## 🛠️ Getting Started

### Prerequisites
*   **Node.js** (v18+)
*   **GitHub Personal Access Token** (Classic) with `public_repo` and `read:user` scopes.

### Installation

1.  **Clone the repo**
    ```sh
    git clone https://github.com/your-username/gitstats.git
    cd gitstats
    ```

2.  **Install Dependencies**
    ```sh
    npm install
    ```

3.  **Configure Environment**
    Create a `.env.local` file in the root directory:
    ```env
    VITE_GITHUB_TOKEN=your_github_token_here
    ```

4.  **Run Development Server**
    ```sh
    npm run dev
    ```

---

## 📂 Project Structure

```
src/
├── components/
│   ├── charts/       # Recharts visualizations (Pie, Bar)
│   ├── form/         # Search input & history logic
│   ├── repo/         # Repository lists & cards
│   ├── ui/           # Shadcn UI primitives (Button, Card, etc.)
│   └── user/         # Profile card & stats container
├── hooks/            # Custom hooks (useUser)
├── lib/              # Utilities (cn, formatters)
├── App.tsx           # Main layout & routing
├── queries.ts        # GraphQL query definitions
└── main.tsx          # Entry point & Apollo Provider
```

---

<div align="center" style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid hsl(var(--border));">
  <p style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; color: hsl(var(--muted-foreground));">
    Developed with passion by
  </p>
  <p style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 20px; font-weight: 600; margin-top: 0.25rem; background: linear-gradient(to right, hsl(var(--foreground)), hsl(var(--muted-foreground))); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
    Tablawy
  </p>
  <a href="https://vercel.com/?utm_source=ikitchen&utm_campaign=oss" target="_blank" rel="noopener noreferrer" style="margin-top: 1.5rem; display: inline-block;">
    <img src="https://www.datocms-assets.com/31049/1618983297-powered-by-vercel.svg" alt="Powered by Vercel" />
  </a>
</div>
