import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from 'lucide-react';

interface UpdateCardProps {
  title: string;
  date: string;
  category: 'Milestone' | 'Publication' | 'Event';
  description: string;
  image?: string;
}

export default function UpdateCard({ title, date, category, description, image }: UpdateCardProps) {
  const categoryColors = {
    Milestone: 'bg-primary/10 text-primary',
    Publication: 'bg-accent/10 text-accent',
    Event: 'bg-chart-3/10 text-chart-3',
  };

  return (
    <Card className="hover-elevate transition-all duration-300" data-testid={`card-update-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      {image && (
        <div className="overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge className={categoryColors[category]} data-testid={`badge-category-${category.toLowerCase()}`}>
            {category}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{date}</span>
          </div>
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
