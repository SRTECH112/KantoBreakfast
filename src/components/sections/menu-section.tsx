import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  tags?: string[];
  image?: string; // Placeholder for future image implementation
}

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  id?: string;
}

export function MenuSection({ title, items, id }: MenuSectionProps) {
  return (
    <section id={id} className="py-12">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold font-serif mb-8 border-b pb-4">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow border-none bg-card">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start gap-4">
                  <CardTitle className="text-lg font-bold">{item.name}</CardTitle>
                  <span className="font-bold text-primary whitespace-nowrap">{item.price}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="text-xs font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
