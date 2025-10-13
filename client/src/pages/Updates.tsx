import { useState } from 'react';
import UpdateCard from '@/components/UpdateCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import metroImage from '@assets/stock_images/mumbai_suburban_rail_f21c0ea1.jpg';
import infrastructureImage from '@assets/stock_images/mumbai_railway_stati_b819d145.jpg';
import cityImage from '@assets/stock_images/mumbai_local_train_c_a30766e6.jpg';

export default function Updates() {
  const [filter, setFilter] = useState<'all' | 'Milestone' | 'Publication' | 'Event'>('all');

  const updates = [
    {
      title: 'Consultative Workshop at Churchgate Station',
      date: 'September 24, 2025',
      category: 'Event' as const,
      description: 'A consultative workshop will be held at Churchgate station building to present work done so far to stakeholders and gather suggestions for next steps. Contact: Mr. Ajhay Waghmare (88501 99744) or Madhu N. Belur (99874 66279) for exact time and venue.',
      image: infrastructureImage,
    },
    {
      title: 'Inception Workshop at IIT Bombay',
      date: 'February 8, 2025',
      category: 'Event' as const,
      description: 'Attended by 40+ officials from Central Railways, Western Railways, MRVC, BEST, MMRDA, Mumbai Metro, and urban development departments. The workshop took stock of priorities across entities for integrated public transport planning.',
      image: cityImage,
    },
    {
      title: 'MRVC-IIT Bombay Contract Signing',
      date: 'January 2025',
      category: 'Milestone' as const,
      description: 'Mumbai Rail Vikas Corporation and IIT Bombay officially signed a 2.5-year study contract focusing on financial and economic sustainability of suburban railway systems in MMR.',
      image: metroImage,
    },
    {
      title: 'AC Rolling Stock Procurement Initiative',
      date: 'January 2025',
      category: 'Milestone' as const,
      description: 'Procurement of air-conditioned rakes for Central and Western Railway zones is underway. Fleet deployment will be phased over several years to augment existing services.',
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
