import HeroSlider from '@/components/HeroSlider';
import FeatureCard from '@/components/FeatureCard';
import { Train, Target, Users, TrendingUp, Zap, Shield } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Train,
      title: 'AC Rolling Stock Integration',
      description: 'Strategic deployment planning for air-conditioned rakes across Central and Western Railway zones in MMR.',
    },
    {
      icon: TrendingUp,
      title: 'Financial Sustainability',
      description: 'Comprehensive framework for economic viability and long-term financial planning of suburban rail operations.',
    },
    {
      icon: Target,
      title: 'Service Planning',
      description: 'Detailed 10-year horizon study of service delivery and operational optimization for suburban rail.',
    },
    {
      icon: Users,
      title: 'Multi-Modal Integration',
      description: 'Analysis of suburban rail services in conjunction with other urban transport modes in MMR.',
    },
    {
      icon: Zap,
      title: 'Operational Efficiency',
      description: 'Research-driven insights for enhanced suburban rail operations and service quality improvements.',
    },
    {
      icon: Shield,
      title: 'Stakeholder Engagement',
      description: 'Collaborative approach involving Central Railways, Western Railways, MRVC, and other transport entities.',
    },
  ];

  return (
    <div>
      <HeroSlider />
      
      <section className="py-16 md:py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              About the Project
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              In January 2025, MRVC and IIT Bombay signed a contract for a 2.5-year study examining financial and economic 
              sustainability of suburban railway systems in the Mumbai Metropolitan Region. This comprehensive research will 
              assess service planning, delivery optimization, and AC rolling stock deployment over a 10-year horizon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
