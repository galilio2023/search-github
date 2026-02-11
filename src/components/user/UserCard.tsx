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
    <Card className="w-full h-full border-none shadow-none bg-transparent lg:bg-card lg:border lg:shadow-sm overflow-visible">
      <CardHeader className="flex flex-col items-center text-center pb-2">
        <div className="relative w-32 h-32 mb-4">
          <img
            src={avatarUrl}
            alt={name}
            className="w-full h-full rounded-full object-cover border-4 border-background shadow-lg"
          />
        </div>
        <h2 className="text-2xl font-bold tracking-tight truncate w-full" title={name || "User"}>
          {name || "User"}
        </h2>
        <p className="text-muted-foreground text-sm truncate w-full" title={`@${login}`}>
          @{login}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {bio && (
          <p className="text-center text-sm text-muted-foreground leading-relaxed line-clamp-4 hover:line-clamp-none transition-all duration-300" title={bio}>
            {bio}
          </p>
        )}
        
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 text-muted-foreground min-w-0 group relative">
            <Building2 className="w-4 h-4 shrink-0" />
            <span className="truncate">{company || "Not Available"}</span>
            {company && (
              <div className="absolute left-0 -top-8 hidden group-hover:block z-50 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
                {company}
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-3 text-muted-foreground min-w-0 group relative">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">{location || "Not Available"}</span>
            {location && (
              <div className="absolute left-0 -top-8 hidden group-hover:block z-50 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
                {location}
              </div>
            )}
          </div>

          {websiteUrl && (
            <div className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors min-w-0 group relative">
              <LinkIcon className="w-4 h-4 shrink-0" />
              <a href={websiteUrl} target="_blank" rel="noreferrer" className="truncate hover:underline">
                {websiteUrl}
              </a>
              <div className="absolute left-0 -top-8 hidden group-hover:block z-50 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-md whitespace-nowrap max-w-[200px] truncate">
                {websiteUrl}
              </div>
            </div>
          )}
          
          {twitterUsername && (
            <div className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors min-w-0 group relative">
              <Twitter className="w-4 h-4 shrink-0" />
              <a href={`https://twitter.com/${twitterUsername}`} target="_blank" rel="noreferrer" className="truncate hover:underline">
                @{twitterUsername}
              </a>
              <div className="absolute left-0 -top-8 hidden group-hover:block z-50 bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
                @{twitterUsername}
              </div>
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
