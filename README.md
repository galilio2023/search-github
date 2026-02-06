<div align="center">
  <img src="src/assets/tablawy-logo.png" alt="Tablawy Logo" width="150"/>
  <h1>Search GitHub Users</h1>
  <p>
    A modern web application that allows you to search for GitHub users and visualize their profile data. Built with React, Vite, GraphQL, and Apollo Client.
  </p>
  <p>
    <a href="https://github.com/your-username/search-github-users-graphql-apollo-client/issues">Report Bug</a>
    ·
    <a href="https://github.com/your-username/search-github-users-graphql-apollo-client/issues">Request Feature</a>
  </p>
</div>

---

## About The Project

This project is a great example of a modern, data-driven React application. It leverages the power of GraphQL to fetch precise data from the GitHub API and uses Apollo Client to manage that data seamlessly. The UI is built with Tailwind CSS and Shadcn/UI for a clean, responsive, and accessible user experience.

### Key Features:

*   **GitHub User Search**: Find any user on GitHub.
*   **Detailed User Profile**: View user information, including bio, location, and social links.
*   **Repository Statistics**: See a user's most popular, forked, and used languages in visually appealing charts.
*   **Error Handling**: Graceful error handling for not-found users and API issues.
*   **Loading States**: Smooth loading skeletons for a better user experience.

---

## How It Works: The Tech Under the Hood

This project demonstrates a powerful and efficient way to handle data in a modern web application. Here’s a breakdown of the key technologies and how they work together.

### GraphQL: The Query Language for your API

Instead of relying on multiple REST endpoints that return fixed data structures, we use GraphQL. This allows us to ask for exactly the data we need, nothing more and nothing less.

**The Query:**

Our GraphQL query is defined in `src/queries.ts`. It specifies all the user data we need in a single request:

```graphql
query ($login: String!) {
  user(login: $login) {
    name
    avatarUrl
    bio
    # ... and so on
  }
}
```

This single query fetches the user's profile, repository stats, and more, all in one go. This is much more efficient than making multiple REST API calls.

### Apollo Client: The State Management Library for GraphQL

Apollo Client is the glue that connects our React application to the GraphQL API. It handles the entire data lifecycle, from fetching and caching to updating the UI.

**The Setup:**

In `src/apolloClient.ts`, we configure Apollo Client to communicate with the GitHub GraphQL API.

1.  **HttpLink**: This creates a link to the API endpoint and includes our GitHub Personal Access Token in the headers for authentication.
2.  **ErrorLink**: This is middleware that catches and logs any GraphQL or network errors, making debugging much easier.
3.  **InMemoryCache**: This is one of Apollo Client's most powerful features. It automatically caches the results of our queries. If we request the same data again, Apollo will serve it from the cache instead of making another network request, making the app feel incredibly fast.

**The Hook:**

We've created a custom hook, `useUser`, to encapsulate our data-fetching logic:

```typescript
// src/hooks/useUser.ts
import { useQuery } from "@apollo/client";
import { GET_USER } from "@/queries";

export const useUser = (userName: string) => {
  const { data, loading, error } = useQuery(GET_USER, {
    variables: { login: userName },
  });

  return { data, loading, error };
};
```

The `useQuery` hook from Apollo Client is doing all the heavy lifting:

*   It automatically fetches the data when the component mounts.
*   It provides `loading` and `error` states that we can use to show feedback to the user.
*   It returns the `data` once the query is complete.
*   It automatically re-renders the component with the new data.

---

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   npm
    ```sh
    npm install npm@latest -g
    ```
*   A GitHub Personal Access Token. You can generate one [here](https://github.com/settings/tokens). Make sure to give it the `public_repo` and `read:user` scopes.

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your-username/search-github-users-graphql-apollo-client.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Create a `.env.local` file in the root of the project and add your GitHub token:
    ```
    VITE_GITHUB_TOKEN=YOUR_TOKEN_HERE
    ```
4.  Start the development server:
    ```sh
    npm run dev
    ```

---

<div align="center">
  <p>TABLAWY</p>
</div>
