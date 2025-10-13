import HeroSlider from '@/components/HeroSlider';
import FeatureCard from '@/components/FeatureCard';
import { Train, Target, Users, TrendingUp, Zap, Shield } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Train,
      title: 'Modern Infrastructure',
      description: 'State-of-the-art railway and metro infrastructure development using cutting-edge engineering solutions.',
    },
    {
      icon: Zap,
      title: 'Advanced Technology',
      description: 'Integration of AI, IoT, and smart systems for enhanced operational efficiency and passenger experience.',
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Comprehensive safety research and implementation of world-class security protocols.',
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Improving connectivity and accessibility for millions of Mumbai commuters daily.',
    },
    {
      icon: Target,
      title: 'Sustainable Solutions',
      description: 'Environmentally conscious designs promoting green transportation and reduced carbon footprint.',
    },
    {
      icon: TrendingUp,
      title: 'Research Excellence',
      description: 'Pioneering research collaboration between academia and industry for innovative outcomes.',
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
              A groundbreaking collaboration between IIT Bombay and Mumbai Railway Vikas Corporation (MRVC) 
              to revolutionize Mumbai's suburban rail and metro systems through research, innovation, and technology.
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
