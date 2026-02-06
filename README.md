<div align="center">
  <img src="src/assets/tablawy-logo.png" alt="Tablawy Logo" width="150"/>
  <h1>Search GitHub Users</h1>
  <p>
    A modern web application that allows you to search for GitHub users and visualize their profile data. Built with React, Vite, GraphQL, and Apollo Client.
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

## 🚀 Live Preview

> **Note**: To make this section shine, replace the image below with a screenshot or a GIF of your running application!

![Project Preview](https://via.placeholder.com/800x400.png?text=Your+Project+Screenshot+Here)

---

## ✨ Key Features

*   **🔍 User Search**: Find any user on GitHub by their username.
*   **👤 Detailed Profile**: View comprehensive user information, including bio, location, company, and social links.
*   **📊 Data Visualization**: See a user's most popular repositories, most forked projects, and top languages displayed in clean, interactive charts.
*   **✅ Error Handling**: Graceful error handling for not-found users and API issues.
*   **🦴 Loading States**: Smooth loading skeletons provide a better user experience while data is being fetched.
*   **📱 Responsive Design**: A clean and accessible UI that works on all devices, thanks to Tailwind CSS.

---

## ⚙️ How It Works: The Tech Under the Hood

This project demonstrates a powerful and efficient way to handle data in a modern web application. Here’s a breakdown of the key technologies and how they work together.

### What is GraphQL?

Instead of relying on multiple REST endpoints that return fixed data structures (e.g., `/user`, `/user/repos`), we use GraphQL. It's a query language for your API that allows you to ask for exactly the data you need in a single request.

> **The Query:** Our GraphQL query, defined in `src/queries.ts`, specifies all the user data we need. This single, efficient query fetches the user's profile, repository stats, and more, all in one go.

```graphql
// src/queries.ts
query ($login: String!) {
  user(login: $login) {
    name
    avatarUrl
    bio
    location
    repositories(first: 100) {
      totalCount
      nodes {
        name
        stargazerCount
      }
    }
    # ... and so on
  }
}
```

### What is Apollo Client?

Apollo Client is the glue that connects our React application to the GraphQL API. It handles the entire data lifecycle, from fetching and caching to updating the UI.

> **The Setup:** In `src/apolloClient.ts`, we configure Apollo Client to communicate with the GitHub GraphQL API. It uses an `HttpLink` to send requests and an `InMemoryCache` to automatically cache the results. If you search for the same user again, the data is served instantly from the cache, making the app feel incredibly fast.

> **The Hook:** We created a custom hook, `useUser`, to make data-fetching clean and reusable. The `useQuery` hook from Apollo does all the heavy lifting: fetching data, handling loading/error states, and automatically re-rendering the component.

```tsx
// src/hooks/useUser.ts
import { useQuery } from "@apollo/client";
import { GET_USER } from "@/queries";

export const useUser = (userName: string) => {
  // `useQuery` fetches data and provides loading/error states
  const { data, loading, error } = useQuery(GET_USER, {
    variables: { login: userName },
  });

  return { data, loading, error };
};
```

---

## 🛠️ Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   **Node.js** (v18 or higher)
*   **npm** (usually comes with Node.js)
*   A **GitHub Personal Access Token (Classic)**.
    *   You can generate one [here](https://github.com/settings/tokens/new).
    *   You only need to grant it two scopes: **`public_repo`** and **`read:user`**.

### Installation

1.  **Clone the repo**
    ```sh
    git clone https://github.com/your-username/search-github-users-graphql-apollo-client.git
    ```
2.  **Navigate to the project directory**
    ```sh
    cd search-github-users-graphql-apollo-client
    ```
3.  **Install NPM packages**
    ```sh
    npm install
    ```
4.  **Set up your environment variables**
    *   Create a `.env.local` file in the root of the project.
    *   Add your GitHub token to it:
        ```
        VITE_GITHUB_TOKEN=YOUR_TOKEN_HERE
        ```
5.  **Start the development server**
    ```sh
    npm run dev
    ```
    The application should now be running on `http://localhost:5173` (or a similar port).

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
