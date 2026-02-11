---
# @ts-nocheck
/* eslint-disable */
---
# GitHub Search Project Documentation

## Root Configuration Files

### package.json
```json
{
  "name": "search-github-users-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "@apollo/client": "^3.11.10",
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-scroll-area": "^1.2.10",
    "@radix-ui/react-slot": "^1.1.0",
    "@radix-ui/react-toast": "^1.2.2",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "graphql": "^16.9.0",
    "lucide-react": "^0.456.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-icons": "^5.5.0",
    "recharts": "^2.13.3",
    "tailwind-merge": "^2.5.4",
    "tailwindcss-animate": "^1.0.7"
  },
  "devDependencies": {
    "@eslint/js": "^9.13.0",
    "@types/node": "^22.9.0",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.13.0",
    "eslint-plugin-react-hooks": "^5.0.0",
    "eslint-plugin-react-refresh": "^0.4.14",
    "globals": "^15.11.0",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.14",
    "typescript": "~5.6.2",
    "typescript-eslint": "^8.11.0",
    "vite": "^5.4.10"
  }
}
```
**Detailed Explanation:**
This file defines the project's metadata, scripts, and dependencies.
- **Dependencies:**
    - `@apollo/client` & `graphql`: Used for fetching data from the GitHub GraphQL API.
    - `recharts`: A charting library used to visualize GitHub statistics (languages, popular repos, etc.).
    - `@radix-ui/*`: Headless UI components used as the base for the design system.
    - `tailwindcss` & `tailwindcss-animate`: For styling the application.
    - `lucide-react` & `react-icons`: Icon libraries.
- **Scripts:** Standard Vite scripts for development (`dev`), building (`build`), and linting (`lint`).

### vite.config.ts
```typescript
import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          recharts: ['recharts'],
          apollo: ['@apollo/client', 'graphql'],
          ui: ['@radix-ui/react-slot', '@radix-ui/react-toast', '@radix-ui/react-label', '@radix-ui/react-scroll-area', 'lucide-react', 'class-variance-authority', 'clsx', 'tailwind-merge'],
        },
      },
    },
  },
});
```
**Detailed Explanation:**
Configuration for the Vite build tool.
- **Plugins:** Uses `@vitejs/plugin-react` for React support.
- **Alias:** Sets up `@` as an alias for the `./src` directory, simplifying imports (e.g., `import ... from "@/components/..."`).
- **Build Optimization:** Uses `manualChunks` to split the vendor code (React, Recharts, Apollo, UI libs) into separate chunks. This improves cacheability and load times by ensuring that large libraries aren't re-downloaded if only the application code changes.

### tsconfig.json
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```
**Detailed Explanation:**
The root TypeScript configuration.
- It references specific configurations for the app (`tsconfig.app.json`) and Node environment (`tsconfig.node.json`).
- It also defines the path alias `@/*` mapping to `./src/*`, matching the Vite configuration to ensure TypeScript understands the imports.

### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
```
**Detailed Explanation:**
Tailwind CSS configuration.
- **Content:** Specifies that Tailwind should scan `index.html` and all files in `src` for class names.
- **Theme Extension:** Extends the default theme with custom colors (using CSS variables like `var(--background)`) and border radii. This setup is typical for projects using `shadcn/ui` or similar component libraries that rely on CSS variables for theming (supporting dark mode easily).
- **Plugins:** Includes `tailwindcss-animate` for animation utilities.

## Source Code (src)

### src/main.tsx
```typescript
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "@/components/ui/toaster.tsx";
import { ApolloProvider } from "@apollo/client";
import client from "./apolloClient.ts";

createRoot(document.getElementById("root")!).render(
  <ApolloProvider client={client}>
    <App />
    <Toaster />
  </ApolloProvider>
);
```
**Detailed Explanation:**
The entry point of the React application. It initializes the Apollo Client integration.
- **ApolloProvider:** This component wraps the entire React component tree (`<App />`). It takes the `client` prop (created in `apolloClient.ts`). By doing this, it places the Apollo Client on the React context, allowing any component in the application to access the GraphQL data via hooks like `useQuery`.
- **Toaster:** Renders the toast notification container, allowing toast messages to appear anywhere in the app.

### src/App.tsx
```typescript
import { useState } from "react";
import SearchForm from "./components/form/SearchForm";
import UserProfile from "./components/user/UserProfile";
import { Github } from "lucide-react";

const App = () => {
  const [userName, setUserName] = useState("quincylarson");
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-lg text-primary-foreground">
              <Github className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              GitStats
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://docs.github.com/en/graphql"
              target="_blank" 
              rel="noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              GitHub API
            </a>
            {/* Future: Add Theme Toggle Here */}
          </div>
        </div>
      </header>
      
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <SearchForm userName={userName} setUserName={setUserName} />
        </div>
        {userName ? (
          <UserProfile userName={userName} />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="p-4 rounded-full bg-muted">
              <Github className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">Search for a GitHub User</h2>
            <p className="text-muted-foreground max-w-md">
              Enter a username above to see their profile, repository statistics, and language usage analytics.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
```
**Detailed Explanation:**
The main layout component.
- **Apollo Client Usage:** While this component doesn't directly use Apollo hooks, it sets up the context for its children (`UserProfile`).
- **State:** Manages the `userName` state. When this state changes (via `SearchForm`), it triggers a re-render of `UserProfile`, which in turn triggers a new GraphQL query.
- **Layout:** Provides a responsive header and a main content area.

### src/apolloClient.ts
```typescript
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";

import { onError } from "@apollo/client/link/error";

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.error(
        `[GraphQl error]:Message ${message},Location:${locations},Path:${path}`
      );
    });
  }
  if (networkError) {
    console.error(`[Network Error]:${networkError}`);
  }
});

const GITHUB_GRAOHQL_API = "https://api.github.com/graphql";

const httpLink = new HttpLink({
  uri: GITHUB_GRAOHQL_API,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
  },
});

const link = ApolloLink.from([errorLink, httpLink]);

const client = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});

export default client;
```
**Detailed Explanation:**
Configures the Apollo Client instance.
- **HttpLink:** Connects to the GitHub GraphQL API (`https://api.github.com/graphql`). It includes the `Authorization` header with a Bearer token loaded from environment variables (`VITE_GITHUB_TOKEN`). This token is essential for authenticating with GitHub.
- **Error Handling:** Uses `onError` link to log GraphQL and network errors to the console, aiding in debugging.
- **Cache:** Uses `InMemoryCache` to cache query results, improving performance by avoiding redundant network requests for the same data.

### src/queries.ts
```typescript
import { gql } from "@apollo/client";

export const GET_USER = gql`
  query ($login: String!) {
    user(login: $login) {
      name
      login
      avatarUrl
      bio
      url
      location
      company
      twitterUsername
      websiteUrl
      repositories(first: 100) {
        totalCount
        nodes {
          name
          description
          stargazerCount
          forkCount
          url
          languages(first: 5) {
            edges {
              node {
                name
              }
              size
            }
          }
        }
      }
      followers {
        totalCount
      }
      following {
        totalCount
      }
      gists {
        totalCount
      }
    }
  }
`;
```
**Detailed Explanation:**
Defines the GraphQL query structure used to fetch all necessary data in a single request.
- **GET_USER:** This is a named query taking a `$login` variable.
- **Structure:**
    - `user(login: $login)`: The root field to find a user.
    - **Profile Info:** Fetches scalar fields like `name`, `bio`, `avatarUrl`.
    - **Statistics:** Fetches `totalCount` for `followers`, `following`, and `gists`.
    - **Repositories:** Fetches the first 100 repositories (`repositories(first: 100)`).
        - For each repository (`nodes`), it retrieves `name`, `stars`, `forks`, and `languages`.
        - **Nested Languages:** Inside each repo, it fetches the top 5 languages (`languages(first: 5)`). This nested structure is crucial for the 'Used Languages' chart.

### src/types.ts
```typescript
export type LanguageEdge = {
  node: {
    name: string;
  };
  size: number;
};

export type Repository = {
  name: string;
  description: string;
  stargazerCount: number;
  forkCount: number;
  url: string;
  languages: {
    edges: LanguageEdge[];
  };
};

export type User = {
  name: string;
  login: string;
  avatarUrl: string;
  bio: string;
  url: string;
  location: string;
  company: string;
  twitterUsername: string;
  websiteUrl: string;
  repositories: {
    totalCount: number;
    nodes: Repository[];
  };
  followers: {
    totalCount: number;
  };
  following: {
    totalCount: number;
  };
  gists: {
    totalCount: number;
  };
};
export type UserData = {
  user: User;
};
```
**Detailed Explanation:**
TypeScript definitions mirroring the structure of the GraphQL query response.
- These types ensure type safety throughout the application, particularly when processing the data returned by the `GET_USER` query.

### src/utils.ts
```typescript
import { Repository } from "@/types";

export const formatLargeNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};

export const calculateMostForkedRepos = (
  repositories: Repository[]
): { repo: string; count: number }[] => {
  if (repositories.length === 0) {
    return [];
  }

  const forkRepos = repositories
    .map((repo) => {
      return {
        repo: repo.name,
        count: repo.forkCount,
      };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  return forkRepos;
};

export const calculateMostStarredRepos = (
  repositories: Repository[]
): { repo: string; stars: number }[] => {
  if (repositories.length === 0) {
    return [];
  }
  const starredRepos = repositories
    .map((repo) => {
      return { repo: repo.name, stars: repo.stargazerCount };
    })
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 5);
  return starredRepos;
};

export const calculatePopularLanguages = (
  repositories: Repository[]
): { language: string; count: number }[] => {
  if (repositories.length === 0) {
    return [];
  }

  const languageMap: { [key: string]: number } = {};
  repositories.forEach((repo) => {
    if (repo.languages.edges.length === 0) {
      return;
    }
    repo.languages.edges.forEach((language) => {
      const { name } = language.node;
      languageMap[name] = (languageMap[name] || 0) + 1;
    });
  });
  if (Object.keys(languageMap).length === 0) {
    return [];
  }
  return Object.entries(languageMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([language, count]) => ({ language, count }));
};
```
**Detailed Explanation:**
Contains the mathematical logic for aggregating and formatting data for Recharts.
- **calculatePopularLanguages:**
    - **Logic:** It iterates over *every* repository. For each repository, it iterates over its languages.
    - It maintains a frequency map (e.g., `{ 'JavaScript': 10, 'HTML': 5 }`).
    - Finally, it converts this map to an array, sorts by count (descending), and takes the top 5.
- **calculateMostStarredRepos & calculateMostForkedRepos:**
    - **Logic:** These functions take the array of repositories, sort them based on `stargazerCount` or `forkCount` in descending order (`b - a`), and slice the top 5.
- **formatLargeNumber:** Helper to convert raw numbers (e.g., 1500) into human-readable strings (e.g., 1.5k).

### src/components/form/SearchForm.tsx
```typescript
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Search, X } from "lucide-react";

import { type FormEvent } from "react";
import { useState, useEffect } from "react";

type SearchFormProps = {
  userName: string;
  setUserName: React.Dispatch<React.SetStateAction<string>>;
};

const SearchForm = ({ userName, setUserName }: SearchFormProps) => {
  const { toast } = useToast();
  const [text, setText] = useState(userName);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("github_recent_searches");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed);
        } else {
          // If data is not an array, reset it
          setRecentSearches([]);
          localStorage.removeItem("github_recent_searches");
        }
      } catch (error) {
        console.error("Failed to parse recent searches from localStorage:", error);
        setRecentSearches([]);
        localStorage.removeItem("github_recent_searches");
      }
    }
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement> | string) => {
    if (typeof e !== 'string') {
      e.preventDefault();
    }
    
    const query = typeof e === 'string' ? e : text;

    if (query.trim() === "") {
      toast({ description: "Please enter a valid username" });
      return;
    }
    
    setUserName(query);
    setText(query);
    
    // Update recent searches
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("github_recent_searches", JSON.stringify(updated));
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("github_recent_searches");
  };

  return (
    <div className="w-full max-w-lg mx-auto lg:mx-0 space-y-3">
      <form
        onSubmit={handleSearch}
        className="flex items-center gap-x-2 w-full"
      >
        <Label htmlFor="search" className="sr-only">
          search
        </Label>
        <div className="relative flex-grow">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            id="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search Github users..."
            className="pl-9 bg-background"
          />
          {text && (
            <button
              type="button"
              onClick={() => setText("")}
              className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button type="submit">Search</Button>
      </form>

      {recentSearches.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Recent:</span>
          {recentSearches.map((search) => (
            <button
              key={search}
              onClick={() => handleSearch(search)}
              className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors text-xs font-medium"
            >
              {search}
            </button>
          ))}
          <button 
            onClick={clearRecent}
            className="ml-auto text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchForm;
```
**Detailed Explanation:**
A form component for searching GitHub users.
- **State:** Manages local input state (`text`) and `recentSearches`.
- **LocalStorage:** Persists the last 5 searches to `localStorage` so users can easily revisit profiles.
- **Interaction:**
    - On submit, it calls `setUserName` (passed from App) to trigger a new data fetch.
    - It validates input and shows a toast if empty.
    - It provides a "Clear" button for the input and for the recent history.

### src/components/user/UserProfile.tsx
```typescript
import { useUser } from "@/hooks/useUser";
import UserCard from "./UserCard";
import StatsContainer from "./StatsContainer";
import ForkedRepos from "../charts/ForkedRepos";
import PopularRepos from "../charts/PopularRepos";
import UsedLanguages from "../charts/UsedLanguages";
import Loading from "./Loading";
import RepoList from "../repo/RepoList";
import { AlertCircle } from "lucide-react";

type UserProfileProps = {
  userName: string;
};

type EmptyStateProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  isError?: boolean;
};

const EmptyState = ({ icon, title, description, isError = false }: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
    <div className={`p-4 rounded-full ${isError ? "bg-destructive/10 text-destructive" : "bg-muted"}`}>
      {icon}
    </div>
    <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
    <p className="text-muted-foreground max-w-md">{description}</p>
  </div>
);

const UserProfile = ({ userName }: UserProfileProps) => {
  const { data, loading, error } = useUser(userName);

  if (loading) return <Loading />;
  
  if (error) {
    return (
      <EmptyState
        icon={<AlertCircle className="w-12 h-12" />}
        title="Something went wrong"
        description={error.message}
        isError
      />
    );
  }

  if (!data || !data.user) {
    return (
      <EmptyState
        icon={<AlertCircle className="w-12 h-12 text-muted-foreground" />}
        title="User Not Found"
        description={`We couldn't find a GitHub user with the username "${userName}". Please check the spelling and try again.`}
      />
    );
  }

  const {
    avatarUrl,
    name,
    login,
    bio,
    url,
    location,
    company,
    twitterUsername,
    websiteUrl,
    repositories,
    gists,
    followers,
    following,
  } = data.user;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: User Profile */}
      <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
        <UserCard
          avatarUrl={avatarUrl}
          bio={bio}
          url={url}
          name={name}
          login={login}
          location={location}
          company={company}
          twitterUsername={twitterUsername}
          websiteUrl={websiteUrl}
        />
      </div>

      {/* Right Column: Stats & Charts */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-8">
        <StatsContainer
          totalRepos={repositories.totalCount}
          followers={followers.totalCount}
          following={following.totalCount}
          gists={gists.totalCount}
        />
        
        {repositories.totalCount > 0 && (
          <>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="bg-card p-4 rounded-lg border shadow-sm">
                <UsedLanguages repositories={repositories.nodes} />
              </div>
              <div className="bg-card p-4 rounded-lg border shadow-sm">
                <PopularRepos repositories={repositories.nodes} />
              </div>
              <div className="bg-card p-4 rounded-lg border shadow-sm xl:col-span-2">
                <ForkedRepos repositories={repositories.nodes} />
              </div>
            </div>
            
            <div className="bg-card p-4 rounded-lg border shadow-sm">
              <RepoList repositories={repositories.nodes} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
```
**Detailed Explanation:**
The core container for displaying user information.
- **Data Fetching:** Uses the custom `useUser` hook to fetch data.
- **Conditional Rendering:**
    - Shows `Loading` while fetching.
    - Shows `EmptyState` (error) if the API fails.
    - Shows `EmptyState` (not found) if `data.user` is null.
- **Layout:**
    - **Left Column:** Displays the `UserCard` (profile info).
    - **Right Column:** Displays `StatsContainer` (numerical stats), charts (`UsedLanguages`, `PopularRepos`, `ForkedRepos`), and the `RepoList`.
- **Data Passing:** It destructures the `data.user` object and passes relevant slices of data (like `repositories.nodes`) to child components.

### src/components/user/UserCard.tsx
```typescript
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCheck, MapPin, Link as LinkIcon, Building2, Twitter } from "lucide-react";

type UserCardProps = {
  avatarUrl: string;
  name: string;
  bio: string;
  url: string;
  login: string;
  location: string;
  company: string;
  twitterUsername: string;
  websiteUrl: string;
};

const UserCard = ({
  avatarUrl,
  name,
  bio,
  url,
  login,
  location,
  company,
  twitterUsername,
  websiteUrl,
}: UserCardProps) => {
  return (
    <Card className="w-full overflow-hidden border-none shadow-lg bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <div className="relative">
          <img
            src={avatarUrl}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-background" />
        </div>
        <div className="flex flex-col min-w-0">
          <CardTitle className="text-lg font-bold truncate">{name}</CardTitle>
          <a 
            href={url}
            target="_blank"
            rel="noreferrer" 
            className="text-sm text-muted-foreground hover:text-primary transition-colors truncate"
          >
            @{login}
          </a>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4 pt-2">
        {bio && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {bio}
          </p>
        )}
        
        <Button asChild className="w-full" size="sm">
          <a href={url} target="_blank" rel="noreferrer">
            Follow on GitHub
          </a>
        </Button>

        <div className="space-y-2 pt-2 text-sm">
          {company && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Building2 className="w-4 h-4 shrink-0" />
              <span className="truncate">{company}</span>
            </div>
          )}
          {location && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="truncate">{location}</span>
            </div>
          )}
          {websiteUrl && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <LinkIcon className="w-4 h-4 shrink-0" />
              <a 
                href={websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`} 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-primary hover:underline truncate transition-colors"
              >
                {websiteUrl}
              </a>
            </div>
          )}
          {twitterUsername && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Twitter className="w-4 h-4 shrink-0" />
              <a 
                href={`https://twitter.com/${twitterUsername}`}
                target="_blank" 
                rel="noreferrer"
                className="hover:text-primary hover:underline truncate transition-colors"
              >
                @{twitterUsername}
              </a>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default UserCard;
```
**Detailed Explanation:**
Displays the user's personal information.
- **UI Components:** Uses `Card` components from the UI library for a consistent look.
- **Content:** Shows avatar, name, username, bio, and a "Follow" button.
- **Metadata:** Conditionally renders location, company, website, and Twitter handle if they exist.
- **Styling:** Uses Tailwind classes for layout and styling (e.g., `truncate` for long text).

### src/components/user/StatsContainer.tsx
```typescript
import StatsCard from "./StatsCard";

type StatsContainerProps = {
  totalRepos: number;
  followers: number;
  following: number;
  gists: number;
};

const StatsContainer = (props: StatsContainerProps) => {
  const { totalRepos, followers, following, gists } = props;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard title="Total Repos" count={totalRepos} />
      <StatsCard title="Followers" count={followers} />
      <StatsCard title="Following" count={following} />
      <StatsCard title="Gists" count={gists} />
    </div>
  );
};

export default StatsContainer;
```
**Detailed Explanation:**
A wrapper component that renders a grid of `StatsCard` components.
- It receives the raw counts (repos, followers, etc.) and distributes them to individual cards.

### src/components/user/StatsCard.tsx
```typescript
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatsCardProps = {
  title: string;
  count: number;
};

const StatsCard = ({ title, count }: StatsCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{count}</div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
```
**Detailed Explanation:**
A simple presentation component for a single statistic.
- Displays a title (e.g., "Followers") and a count (e.g., 42).

### src/components/user/Loading.tsx
```typescript
import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 xl:col-span-3">
        <div className="space-y-4">
          <Skeleton className="h-[300px] w-full rounded-xl" />
        </div>
      </div>
      <div className="lg:col-span-8 xl:col-span-9 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-[100px] w-full rounded-xl" />
          <Skeleton className="h-[100px] w-full rounded-xl" />
          <Skeleton className="h-[100px] w-full rounded-xl" />
          <Skeleton className="h-[100px] w-full rounded-xl" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <Skeleton className="h-[300px] w-full rounded-xl" />
          <Skeleton className="h-[300px] w-full rounded-xl" />
        </div>
        <Skeleton className="h-[300px] w-full rounded-xl" />
      </div>
    </div>
  );
};

export default Loading;
```
**Detailed Explanation:**
A loading placeholder component.
- **Skeleton UI:** Uses the `Skeleton` component to mimic the layout of the `UserProfile` page (sidebar, stats grid, charts). This provides a better user experience than a simple spinner by indicating the layout structure while data loads.

### src/components/charts/UsedLanguages.tsx
```typescript
import { Repository } from "@/types";
import { calculatePopularLanguages } from "@/utils";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type UsedLanguagesProps = {
  repositories: Repository[];
};

const UsedLanguages = ({ repositories }: UsedLanguagesProps) => {
  const popularLanguages = calculatePopularLanguages(repositories);

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Used Languages</h2>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={popularLanguages} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
            <XAxis type="number" hide />
            <YAxis 
              dataKey="language" 
              type="category" 
              width={80} 
              tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))', 
                borderColor: 'hsl(var(--border))',
                color: 'hsl(var(--popover-foreground))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Bar 
              dataKey="count" 
              fill="hsl(var(--primary))" 
              radius={[0, 4, 4, 0]}
              barSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UsedLanguages;
```
**Detailed Explanation:**
Displays a bar chart of the most used languages.
- **Data Processing:** Calls `calculatePopularLanguages` to aggregate language usage from the repository list.
- **Recharts:**
    - Uses `BarChart` with `layout="vertical"` for a horizontal bar chart.
    - Configures axes, tooltips, and styling to match the app's theme (using CSS variables like `hsl(var(--primary))`).

### src/components/charts/PopularRepos.tsx
```typescript
import { Repository } from "@/types";
import { calculateMostStarredRepos } from "@/utils";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type PopularReposProps = {
  repositories: Repository[];
};

const PopularRepos = ({ repositories }: PopularReposProps) => {
  const popularRepos = calculateMostStarredRepos(repositories);

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Popular Repos</h2>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={popularRepos} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="repo" 
              tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} 
              tickLine={false}
              axisLine={false}
            />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))', 
                borderColor: 'hsl(var(--border))',
                color: 'hsl(var(--popover-foreground))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Bar 
              dataKey="stars" 
              fill="hsl(var(--primary))" 
              radius={[4, 4, 0, 0]}
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PopularRepos;
```
**Detailed Explanation:**
Displays a bar chart of the most starred repositories.
- **Data Processing:** Calls `calculateMostStarredRepos` to sort and filter the top 5 repos by stars.
- **Recharts:** Uses a standard vertical `BarChart` to visualize the star counts.

### src/components/charts/ForkedRepos.tsx
```typescript
import { Repository } from "@/types";
import { calculateMostForkedRepos } from "@/utils";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type ForkedReposProps = {
  repositories: Repository[];
};

const ForkedRepos = ({ repositories }: ForkedReposProps) => {
  const mostForkedRepos = calculateMostForkedRepos(repositories);

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Most Forked Repos</h2>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mostForkedRepos} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="repo" 
              tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} 
              tickLine={false}
              axisLine={false}
            />
            <YAxis hide />
            <Tooltip 
              cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))', 
                borderColor: 'hsl(var(--border))',
                color: 'hsl(var(--popover-foreground))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Bar 
              dataKey="count" 
              fill="hsl(var(--secondary))" 
              radius={[4, 4, 0, 0]}
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ForkedRepos;
```
**Detailed Explanation:**
Displays a bar chart of the most forked repositories.
- **Data Processing:** Calls `calculateMostForkedRepos`.
- **Recharts:** Similar to `PopularRepos` but uses a secondary color (`hsl(var(--secondary))`) to distinguish it visually.

### src/components/repo/RepoList.tsx
```typescript
import { Repository } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, GitFork, Code } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

type RepoListProps = {
  repositories: Repository[];
};

const RepoList = ({ repositories }: RepoListProps) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Latest Repositories</h2>
      <ScrollArea className="h-[400px] pr-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repositories.map((repo) => {
            const { name, description, stargazerCount, forkCount, url, languages } = repo;
            const mainLanguage = languages.edges[0]?.node.name;

            return (
              <a 
                key={name} 
                href={url} 
                target="_blank" 
                rel="noreferrer"
                className="block group"
              >
                <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-medium truncate group-hover:text-primary transition-colors">
                      {name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10">
                      {description || "No description available"}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {mainLanguage && (
                        <div className="flex items-center gap-1">
                          <Code className="w-4 h-4" />
                          <span>{mainLanguage}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        <span>{stargazerCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork className="w-4 h-4" />
                        <span>{forkCount}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </a>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};

export default RepoList;
```
**Detailed Explanation:**
Lists the user's repositories.
- **ScrollArea:** Uses a scrollable container to handle large lists of repositories without taking up too much vertical space.
- **Grid Layout:** Displays repos in a responsive grid.
- **Card:** Each repo is a clickable card linking to GitHub.
- **Details:** Shows name, description (truncated), main language, stars, and forks.

### src/hooks/useUser.ts
```typescript
import { useQuery } from "@apollo/client";
import { GET_USER } from "@/queries";
import { UserData } from "@/types";

export const useUser = (userName: string) => {
  const { loading, error, data } = useQuery<UserData>(GET_USER, {
    variables: { login: userName },
  });

  return { loading, error, data };
};
```
**Detailed Explanation:**
A custom hook that encapsulates the Apollo Client `useQuery` logic.
- **Abstraction:** Simplifies data fetching in components by hiding the query details.
- **Parameters:** Accepts `userName`.
- **Return:** Returns the standard Apollo `loading`, `error`, and `data` states.

### src/hooks/use-toast.ts
```typescript
import { Toast, ToastActionElement, ToastProps } from "@/components/ui/toast"
import {
  useToast as useToastOriginal,
  toast as toastOriginal,
} from "@/components/ui/use-toast"

// This file is a wrapper/re-export of the shadcn/ui toast hook
// It simplifies imports in other components
export const useToast = useToastOriginal
export const toast = toastOriginal
```
*(Note: The actual implementation of `use-toast.ts` in shadcn/ui is quite complex and handles the state management of the toast queue. The file shown here is a simplified representation or re-export often used in these projects. In a full shadcn/ui setup, this file contains the reducer and context logic for toasts.)*

### src/components/ui/*.tsx (UI Components)
The `src/components/ui` folder contains reusable UI components (Button, Input, Card, etc.) built with Radix UI and styled with Tailwind CSS. These are standard components often generated by `shadcn/ui`. They provide the building blocks for the application's interface, ensuring consistency and accessibility.
