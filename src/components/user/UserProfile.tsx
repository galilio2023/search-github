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
const UserProfile = ({ userName }: UserProfileProps) => {
  const { data, loading, error } = useUser(userName);

  if (loading) return <Loading />;
  
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="p-4 rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">Something went wrong</h2>
        <p className="text-muted-foreground max-w-md">
          {error.message}
        </p>
      </div>
    );
  }

  if (!data || !data.user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="p-4 rounded-full bg-muted">
          <AlertCircle className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">User Not Found</h2>
        <p className="text-muted-foreground max-w-md">
          We couldn't find a GitHub user with the username "{userName}". Please check the spelling and try again.
        </p>
      </div>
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: User Profile */}
      <div className="lg:col-span-4 xl:col-span-3">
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
