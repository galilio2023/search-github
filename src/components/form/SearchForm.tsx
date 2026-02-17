import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Search, X, Command, Zap, Loader2, Trash2 } from "lucide-react";

import { type FormEvent } from "react";
import { useState, useEffect, useRef } from "react";

type SearchFormProps = {
  userName: string;
  setUserName: React.Dispatch<React.SetStateAction<string>>;
};

const SearchForm = ({ userName, setUserName }: SearchFormProps) => {
  const { toast } = useToast();
  const [text, setText] = useState(userName);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // UX: Keyboard shortcut to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("github_recent_searches");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setRecentSearches(parsed);
      } catch (error) {
        console.error("Failed to parse recent searches", error);
      }
    }
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement> | string) => {
    if (typeof e !== 'string') e.preventDefault();
    
    const query = typeof e === 'string' ? e : text;

    if (query.trim() === "") {
      toast({ description: "Please enter a valid username" });
      return;
    }
    
    setIsSearching(true);
    setUserName(query);
    setText(query);
    
    // Simulate system scan delay for UX feel
    setTimeout(() => setIsSearching(false), 800);
    
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("github_recent_searches", JSON.stringify(updated));
  };

  const handleClearHistory = () => {
    setRecentSearches([]);
    localStorage.removeItem("github_recent_searches");
  };

  return (
    <div className="w-full max-w-2xl space-y-6">
      <form
        onSubmit={handleSearch}
        className="group relative flex items-center gap-x-4 w-full p-2 bg-card/40 backdrop-blur-3xl border border-white/10 rounded-[1.5rem] focus-within:ring-2 focus-within:ring-primary/50 transition-all duration-500 shadow-2xl"
      >
        <Label htmlFor="search" className="sr-only">search</Label>
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-4 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            ref={inputRef}
            type="text"
            id="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search Github users... (Ctrl+K)"
            className="pl-12 h-12 bg-transparent border-none focus-visible:ring-0 text-lg font-black tracking-tight placeholder:text-muted-foreground/30"
          />
          {text && (
            <button
              type="button"
              onClick={() => setText("")}
              className="absolute right-4 top-4 text-muted-foreground hover:text-accent transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        <Button 
          type="submit" 
          disabled={isSearching}
          className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black tracking-widest uppercase text-[10px] shadow-xl transition-all active:scale-95 group/btn min-w-[140px]"
        >
          {isSearching ? (
            <span className="flex items-center gap-2">
              Scanning <Loader2 className="w-3 h-3 animate-spin" />
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Initialize <Zap className="w-3 h-3 group-hover:animate-bounce" />
            </span>
          )}
        </Button>
      </form>

      {recentSearches.length > 0 && (
        <div className="flex flex-wrap items-center gap-4 px-4">
          <div className="flex items-center gap-2 text-[9px] font-black tracking-[0.2em] uppercase text-muted-foreground/40">
            <Command className="w-3 h-3" /> History
          </div>
          {recentSearches.map((search) => (
            <button
              key={search}
              onClick={() => handleSearch(search)}
              className="px-4 py-2 rounded-xl bg-secondary/30 text-secondary-foreground hover:bg-primary/20 hover:text-primary transition-all text-[9px] font-black tracking-widest uppercase border border-white/5"
            >
              {search}
            </button>
          ))}
          <button
            onClick={handleClearHistory}
            className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchForm;
