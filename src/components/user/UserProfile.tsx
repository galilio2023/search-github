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
    <div>
      <UserCard
        avatarUrl={avatarUrl}
        bio={bio}
        url={url}
        name={name}
        location={location}
        company={company}
        twitterUsername={twitterUsername}
        websiteUrl={websiteUrl}
      />
      <StatsContainer
        totalRepos={repositories.totalCount}
        followers={followers.totalCount}
        following={following.totalCount}
        gists={gists.totalCount}
      />
      {repositories.totalCount > 0 && (
        <>
          <RepoList repositories={repositories.nodes} />
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <UsedLanguages repositories={repositories.nodes} />
            <PopularRepos repositories={repositories.nodes} />
            <ForkedRepos repositories={repositories.nodes} />
          </div>
        </>
      )}
    </div>
  );
};

export default UserProfile;
