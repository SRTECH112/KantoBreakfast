import { Star } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface ReviewCardProps {
  name: string;
  rating: number;
  date: string;
  text: string;
  source?: string;
}

export function ReviewCard({ name, rating, date, text, source }: ReviewCardProps) {
  return (
    <Card className="h-full border-none shadow-md bg-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < rating ? "fill-accent text-accent" : "fill-muted text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">{date}</span>
        </div>
        <h4 className="font-bold text-base">{name}</h4>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
          "{text}"
        </p>
        {source && (
            <p className="text-xs text-muted-foreground mt-4 italic">- via {source}</p>
        )}
      </CardContent>
    </Card>
  );
}
