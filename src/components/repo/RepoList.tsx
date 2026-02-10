import { Repository } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Star, GitFork, Eye } from "lucide-react";

type RepoListProps = {
  repositories: Repository[];
};

const RepoList = ({ repositories }: RepoListProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Latest Repositories</h2>
        <Badge variant="secondary">{repositories.length} Total</Badge>
      </div>
      
      <ScrollArea className="h-[400px] rounded-md border p-4">
        <div className="space-y-4">
          {repositories.map((repo) => (
            <div
              key={repo.name}
              className="flex flex-col space-y-2 p-4 rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <a 
                  href={repo.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-semibold hover:underline text-primary text-lg"
                >
                  {repo.name}
                </a>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span>{repo.stargazerCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork className="w-4 h-4" />
                    <span>{repo.forkCount}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2">
                {repo.description || "No description available"}
              </p>
              
              <div className="flex gap-2 pt-2">
                {repo.languages.edges.map((lang) => (
                  <Badge key={lang.node.name} variant="outline" className="text-xs">
                    {lang.node.name}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default RepoList;
