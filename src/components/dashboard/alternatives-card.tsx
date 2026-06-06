import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ALTERNATIVES } from "@/lib/constants";

interface AlternativesCardProps {
  alternatives: string[];
}

export function AlternativesCard({ alternatives }: AlternativesCardProps) {
  const items = alternatives.map((id) => {
    const alt = ALTERNATIVES.find((a) => a.id === id);
    return alt ? { id, label: `${alt.emoji} ${alt.label}` } : { id, label: id };
  });

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Your alternatives</CardTitle>
        <CardDescription>
          Reach for these when urges arise — you chose them for a reason
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <Badge key={item.id} variant="secondary" className="px-3 py-1.5 text-sm">
              {item.label}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
