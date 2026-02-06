import { Repository } from "@/types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

type RepoListProps = {
  repositories: Repository[];
};

const RepoList = ({ repositories }: RepoListProps) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-center mb-4">
        Popular Repositories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repositories.map((repo) => (
          <Card key={repo.name}>
            <CardHeader>
              <CardTitle>
                <a href={repo.url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a>
              </CardTitle>
              <CardDescription>{repo.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between">
                <span>
                  Stars: {repo.stargazerCount}
                </span>
                <span>
                  Forks: {repo.forkCount}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RepoList;
