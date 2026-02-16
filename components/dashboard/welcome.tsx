import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WelcomeMessageProps {
  name: string;
  role: string;
}

export default function WelcomeMessage({ name, role }: WelcomeMessageProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos Días';
    if (hour < 18) return 'Buenas Tardes';
    return 'Buenas Noches';
  };

  const today = new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="w-full overflow-hidden bg-gradient-to-t from-primary/10 ">
      <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {getGreeting()}, <span className="text-primary">{name}</span>! 👋
          </h2>
        </div>
        
        <div className="flex flex-col items-start gap-2 sm:items-end">
           <Badge variant="outline" className="px-3 py-1 text-sm border-primary/20 bg-primary/5 text-primary ">
             {role}
           </Badge>
           <span className="text-xs text-muted-foreground font-mono uppercase">
             {today}
           </span>
        </div>
      </CardContent>
    </Card>
  );
}