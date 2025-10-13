import FeatureCard from '@/components/FeatureCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Train, Network, Cpu, Users, BarChart3, Leaf, Clock, MapPin } from 'lucide-react';

export default function Features() {
  const technicalFeatures = [
    {
      icon: Train,
      title: 'Rolling Stock Analysis',
      description: 'Advanced study of train dynamics, maintenance optimization, and fleet management systems.',
    },
    {
      icon: Network,
      title: 'Network Optimization',
      description: 'Route planning, scheduling algorithms, and capacity enhancement solutions.',
    },
    {
      icon: Cpu,
      title: 'Smart Infrastructure',
      description: 'IoT sensors, predictive maintenance, and real-time monitoring systems.',
    },
    {
      icon: Users,
      title: 'Passenger Flow Management',
      description: 'Crowd analysis, station design optimization, and passenger comfort studies.',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Big data processing, ridership patterns, and operational efficiency metrics.',
    },
    {
      icon: Leaf,
      title: 'Sustainability Research',
      description: 'Energy-efficient systems, renewable energy integration, and carbon reduction strategies.',
    },
    {
      icon: Clock,
      title: 'Real-time Operations',
      description: 'Live tracking systems, automated controls, and emergency response protocols.',
    },
    {
      icon: MapPin,
      title: 'Urban Integration',
      description: 'Last-mile connectivity, multimodal transportation, and city-wide planning.',
    },
  ];

  return (
    <div className="py-16 md:py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Project Features
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive research and development across multiple domains of railway and metro systems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {technicalFeatures.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

        <Card className="border-l-4 border-l-accent">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">Strategic Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">Infrastructure Development</h3>
              <p className="text-muted-foreground">
                Design and implementation of modern railway stations, elevated corridors, underground metro lines, 
                and integrated multimodal hubs.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Technology Integration</h3>
              <p className="text-muted-foreground">
                Deployment of Communication-Based Train Control (CBTC), Platform Screen Doors (PSD), 
                Automatic Fare Collection (AFC), and passenger information systems.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Safety & Security</h3>
              <p className="text-muted-foreground">
                Implementation of CCTV surveillance, emergency evacuation systems, fire safety protocols, 
                and advanced signaling systems.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Operational Excellence</h3>
              <p className="text-muted-foreground">
                Staff training programs, standard operating procedures, quality assurance frameworks, 
                and continuous improvement initiatives.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
