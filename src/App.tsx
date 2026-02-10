import { useState } from "react";
import SearchForm from "./components/form/SearchForm";
import UserProfile from "./components/user/UserProfile";
import { Github } from "lucide-react";

const App = () => {
  const [userName, setUserName] = useState("quincylarson");
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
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
      
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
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
