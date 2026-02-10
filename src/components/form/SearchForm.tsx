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
