import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { MapPin, Building2, Link as LinkIcon, Twitter } from "lucide-react";

type UserCardProps = {
  avatarUrl: string;
  name: string;
  login: string;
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
  login,
  bio,
  url,
  location,
  company,
  twitterUsername,
  websiteUrl,
}: UserCardProps) => {
  return (
    <Card className="w-full h-full border-none shadow-none bg-transparent lg:bg-card lg:border lg:shadow-sm">
      <CardHeader className="flex flex-col items-center text-center pb-2">
        <div className="relative w-32 h-32 mb-4">
          <img
            src={avatarUrl}
            alt={name}
            className="w-full h-full rounded-full object-cover border-4 border-background shadow-lg"
          />
        </div>
        <h2 className="text-2xl font-bold tracking-tight">{name || "User"}</h2>
        <p className="text-muted-foreground text-sm">@{login}</p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {bio && (
          <p className="text-center text-sm text-muted-foreground leading-relaxed">
            {bio}
          </p>
        )}
        
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Building2 className="w-4 h-4" />
            <span className="truncate">{company || "Not Available"}</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span className="truncate">{location || "Not Available"}</span>
          </div>
          {websiteUrl && (
            <div className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
              <LinkIcon className="w-4 h-4" />
              <a href={websiteUrl} target="_blank" rel="noreferrer" className="truncate hover:underline">
                {websiteUrl}
              </a>
            </div>
          )}
          {twitterUsername && (
            <div className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-4 h-4" />
              <a 
                href={`https://twitter.com/${twitterUsername}`} 
                target="_blank" 
                rel="noreferrer"
                className="truncate hover:underline"
              >
                @{twitterUsername}
              </a>
            </div>
          )}
        </div>

        <Button asChild className="w-full" size="lg">
          <a href={url} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default UserCard;
