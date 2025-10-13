import { useState } from 'react';
import UpdateCard from '@/components/UpdateCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import metroImage from '@assets/stock_images/modern_metro_train_i_e3a6fd14.jpg';
import infrastructureImage from '@assets/stock_images/railway_infrastructu_819eb778.jpg';
import cityImage from '@assets/stock_images/city_skyline_urban_t_11b56412.jpg';

export default function Updates() {
  const [filter, setFilter] = useState<'all' | 'Milestone' | 'Publication' | 'Event'>('all');

  const updates = [
    {
      title: 'New Research Publication on Metro Safety Systems',
      date: 'October 1, 2025',
      category: 'Publication' as const,
      description: 'Our team has published groundbreaking research on advanced safety mechanisms for metropolitan rail systems in the International Journal of Transportation.',
      image: infrastructureImage,
    },
    {
      title: 'Phase 2 Infrastructure Completion',
      date: 'September 15, 2025',
      category: 'Milestone' as const,
      description: 'Successfully completed the second phase of infrastructure development, including installation of smart sensors across 15 stations.',
      image: cityImage,
    },
    {
      title: 'Annual Conference on Urban Transportation',
      date: 'September 5, 2025',
      category: 'Event' as const,
      description: 'Join us at the International Conference on Urban Rail Systems at IIT Bombay. Registration now open for industry professionals and researchers.',
    },
    {
      title: 'Advanced Signaling System Implementation',
      date: 'August 20, 2025',
      category: 'Milestone' as const,
      description: 'Deployment of Communication-Based Train Control (CBTC) system on the Western Line, improving safety and reducing headway times.',
      image: metroImage,
    },
    {
      title: 'Journal Article on Passenger Flow Optimization',
      date: 'August 10, 2025',
      category: 'Publication' as const,
      description: 'Published comprehensive study on crowd management and passenger flow optimization during peak hours in Transportation Research Part C.',
    },
    {
      title: 'Workshop on Sustainable Rail Technologies',
      date: 'July 25, 2025',
      category: 'Event' as const,
      description: 'Two-day workshop featuring experts from around the world discussing renewable energy integration in railway systems.',
    },
  ];

  const filteredUpdates = filter === 'all' ? updates : updates.filter(u => u.category === filter);

  return (
    <div className="py-16 md:py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Updates & News
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about our latest milestones, publications, and upcoming events
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full mb-12" onValueChange={(v) => setFilter(v as any)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" data-testid="filter-all">All Updates</TabsTrigger>
            <TabsTrigger value="Milestone" data-testid="filter-milestone">Milestones</TabsTrigger>
            <TabsTrigger value="Publication" data-testid="filter-publication">Publications</TabsTrigger>
            <TabsTrigger value="Event" data-testid="filter-event">Events</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredUpdates.map((update) => (
            <UpdateCard key={update.title} {...update} />
          ))}
        </div>
      </div>
    </div>
  );
}
