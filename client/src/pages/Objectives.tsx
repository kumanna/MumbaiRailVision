import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Target } from 'lucide-react';

export default function Objectives() {
  const primaryObjectives = [
    'Develop advanced solutions for improving operational efficiency of Mumbai suburban railway and metro systems',
    'Conduct cutting-edge research in railway infrastructure, signaling, and passenger safety technologies',
    'Create sustainable and environmentally friendly transportation solutions for urban mobility',
    'Enhance passenger experience through technology integration and service quality improvements',
    'Build capacity through knowledge transfer and skill development programs',
    'Foster innovation through industry-academia collaboration and research partnerships',
  ];

  const expectedOutcomes = [
    {
      title: 'Operational Efficiency',
      description: 'Reduction in delays, improved punctuality, and optimized resource utilization',
    },
    {
      title: 'Passenger Satisfaction',
      description: 'Enhanced comfort, safety, and convenience for millions of daily commuters',
    },
    {
      title: 'Technological Advancement',
      description: 'Implementation of world-class technologies and smart systems',
    },
    {
      title: 'Research Publications',
      description: 'High-impact research papers in international journals and conferences',
    },
    {
      title: 'Knowledge Base',
      description: 'Comprehensive documentation and best practices for railway systems',
    },
    {
      title: 'Economic Impact',
      description: 'Cost savings through optimization and improved service delivery',
    },
  ];

  return (
    <div className="py-16 md:py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Project Objectives
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Clear goals and expected outcomes driving the MRVC-IITB collaboration forward
          </p>
        </div>

        <Card className="mb-12 border-l-4 border-l-primary">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-primary" />
              <CardTitle className="text-2xl md:text-3xl">Primary Objectives</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {primaryObjectives.map((objective, index) => (
                <li key={index} className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-lg">{objective}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Expected Outcomes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expectedOutcomes.map((outcome) => (
              <Card key={outcome.title} className="hover-elevate transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl">{outcome.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{outcome.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="mt-12 bg-primary/5">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Long-term Vision</h3>
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
                To establish a world-class research and development framework that serves as a model for 
                urban transportation systems globally, while directly improving the lives of millions of 
                Mumbai residents through safer, more efficient, and sustainable rail and metro services.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
