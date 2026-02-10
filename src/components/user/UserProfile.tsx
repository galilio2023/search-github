import { useUser } from "@/hooks/useUser";
import UserCard from "./UserCard";
import StatsContainer from "./StatsContainer";
import ForkedRepos from "../charts/ForkedRepos";
import PopularRepos from "../charts/PopularRepos";
import UsedLanguages from "../charts/UsedLanguages";
import Loading from "./Loading";
import RepoList from "../repo/RepoList";

type UserProfileProps = {
  userName: string;
};
const UserProfile = ({ userName }: UserProfileProps) => {
  const { data, loading, error } = useUser(userName);

  if (loading) return <Loading />;
  if (error) return <h2 className="text-xl">{error.message}</h2>;
  if (!data) return <h2 className="text-xl ">User not found</h2>;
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
