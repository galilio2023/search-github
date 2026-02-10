import { Card } from "../ui/card";

type StatsCardProps = {
  title: string;
  count: number;
  icon: React.ReactNode;
};

const StatsCard = ({ count, title, icon }: StatsCardProps) => {
  return (
    <Card className="bg-card hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-row items-center p-6 gap-4">
        <div className="p-3 rounded-full bg-primary/10 text-primary">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold">{count}</h3>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
