import { Button } from "../ui/button";
import { Card, CardDescription, CardTitle, CardHeader } from "../ui/card";
import { FaMapMarkerAlt, FaBuilding, FaTwitter, FaLink } from "react-icons/fa";

type UserCardProps = {
  avatarUrl: string;
  name: string;
  bio: string;
  url: string;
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
  location,
  company,
  twitterUsername,
  websiteUrl,
}: UserCardProps) => {
  return (
    <Card className="w-full lg:w-1/2 mb-8">
      <CardHeader className="flex-row gap-x-8 items-center">
        <img
          src={avatarUrl}
          alt={name}
          className="w-36 h-36 rounded object-cover"
        />
        <div className="flex flex-col gap-y-2">
          <CardTitle>{name || "coding Addict"}</CardTitle>
          <CardDescription>
            {bio || "Passionate about coding and technology"}
          </CardDescription>
          <div className="flex items-center gap-x-2">
            <FaMapMarkerAlt />
            <span>{location || "Not Available"}</span>
          </div>
          <div className="flex items-center gap-x-2">
            <FaBuilding />
            <span>{company || "Not Available"}</span>
          </div>
          <div className="flex items-center gap-x-2">
            <FaTwitter />
            <a
              href={`https://twitter.com/${twitterUsername}`}
              target="_blank"
              rel="noreferrer"
            >
              {twitterUsername || "Not Available"}
            </a>
          </div>
          <div className="flex items-center gap-x-2">
            <FaLink />
            <a href={websiteUrl} target="_blank" rel="noreferrer">
              {websiteUrl || "Not Available"}
            </a>
          </div>
          <Button asChild size="sm" className="w-1/2 mt-2">
            <a href={url} target="_blank" rel="noreferrer">
              Follow
            </a>
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
};

export default UserCard;
