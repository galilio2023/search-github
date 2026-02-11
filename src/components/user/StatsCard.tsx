import { Card } from "../ui/card";
import { formatLargeNumber } from "@/utils";

type StatsCardProps = {
  title: string;
  count: number;
  icon: React.ReactNode;
};

const StatsCard = ({ count, title, icon }: StatsCardProps) => {
  return (
    <Card className="bg-card hover:shadow-md transition-shadow duration-300 overflow-visible group relative z-0 hover:z-10">
      <div className="flex flex-row items-center p-6 gap-4">
        <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
          {icon}
        </div>
        <div className="min-w-0 flex-1 relative">
          {/* Placeholder: Maintains layout, fades out on hover */}
          <div className="group-hover:opacity-0 transition-opacity duration-200">
            <p className="text-sm font-medium text-muted-foreground truncate">{title}</p>
            <h3 className="text-2xl font-bold truncate">{formatLargeNumber(count)}</h3>
          </div>

          {/* Floating Overlay: Appears on hover, floats on top */}
          <div className="absolute top-0 left-0 hidden group-hover:flex flex-col z-50 bg-card border rounded-md shadow-xl p-2 -m-2 w-max max-w-[250px]">
            <p className="text-sm font-medium text-muted-foreground break-words">{title}</p>
            <h3 className="text-2xl font-bold break-words">{formatLargeNumber(count)}</h3>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
