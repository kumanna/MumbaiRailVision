import FeatureCard from '@/components/FeatureCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Train, Network, Cpu, Users, BarChart3, Leaf, Clock, MapPin } from 'lucide-react';
import metroMap from '@assets/Mumbai-Metro-Route-Map_1760346343138.webp';

export default function Features() {
  const technicalFeatures = [
    {
      icon: Train,
      title: 'AC Rolling Stock Deployment',
      description: 'Comprehensive planning for procurement and integration of air-conditioned rakes in Central and Western Railway zones.',
    },
    {
      icon: BarChart3,
      title: 'Financial Modeling',
      description: 'Development of economic frameworks for long-term financial sustainability of suburban rail operations.',
    },
    {
      icon: Network,
      title: 'Service Planning',
      description: '10-year horizon analysis of service delivery patterns and operational strategies for suburban rail.',
    },
    {
      icon: Users,
      title: 'Multi-Modal Coordination',
      description: 'Integration analysis with BEST, Mumbai Metro, and other urban transport modes in MMR.',
    },
    {
      icon: MapPin,
      title: 'Regional Coverage',
      description: 'Study encompassing Mumbai, Navi Mumbai, and entire Mumbai Metropolitan Region operations.',
    },
    {
      icon: Leaf,
      title: 'Economic Sustainability',
      description: 'Framework development for viable and sustainable suburban railway operations as urban transport mode.',
    },
    {
      icon: Clock,
      title: 'Phased Implementation',
      description: 'Strategic timeline for gradual AC rake deployment and service augmentation over multiple years.',
    },
    {
      icon: Cpu,
      title: 'Stakeholder Analysis',
      description: 'Collaborative research involving Central Railways, Western Railways, MRVC, MMRDA, and municipal entities.',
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
            <CardTitle className="text-2xl md:text-3xl">Study Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">AC Rolling Stock Integration</h3>
              <p className="text-muted-foreground">
                Analysis of air-conditioned rake procurement timeline, fleet size projections, and phased service 
                augmentation across Central and Western Railway operating zones over multiple years.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Financial Framework Development</h3>
              <p className="text-muted-foreground">
                Creation of comprehensive models for economic sustainability, revenue optimization, operational cost 
                analysis, and long-term financial viability of suburban rail services.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Multi-Modal Transport Integration</h3>
              <p className="text-muted-foreground">
                Study of suburban rail coordination with BEST undertaking, Mumbai Metro, MMRDA projects, and 
                other urban transport modes to create integrated mobility solutions for MMR.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Stakeholder Collaboration</h3>
              <p className="text-muted-foreground">
                Consultative approach involving Central Railways, Western Railways, MRVC, urban development 
                departments, and municipal corporations across Mumbai, Navi Mumbai, and MMR region.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">Mumbai Metro and Railway Network</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">
              The study examines the integration of suburban railway services with Mumbai's expanding metro network, 
              covering the entire Mumbai Metropolitan Region including Central Railway, Western Railway, and metro lines.
            </p>
            <div className="rounded-lg overflow-hidden border">
              <img 
                src={metroMap} 
                alt="Mumbai Metro and Railway Network Map" 
                className="w-full h-auto object-contain bg-white"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
