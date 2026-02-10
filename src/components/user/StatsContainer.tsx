import StatsCard from "./StatsCard";
import { RiGitRepositoryFill, RiUserFollowFill, RiUserFollowLine, RiCodeBoxFill } from "react-icons/ri";

type StatsContainerProps = {
  totalRepos: number;
  followers: number;
  following: number;
  gists: number;
};

const StatsContainer = (props: StatsContainerProps) => {
  const { totalRepos, followers, following, gists } = props;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
      <StatsCard 
        title="Total Repositories" 
        count={totalRepos} 
        icon={<RiGitRepositoryFill className="w-6 h-6" />} 
      />
      <StatsCard 
        title="Followers" 
        count={followers} 
        icon={<RiUserFollowFill className="w-6 h-6" />} 
      />
      <StatsCard 
        title="Following" 
        count={following} 
        icon={<RiUserFollowLine className="w-6 h-6" />} 
      />
      <StatsCard 
        title="Gists" 
        count={gists} 
        icon={<RiCodeBoxFill className="w-6 h-6" />} 
      />
    </div>
  );
};

export default StatsContainer;
