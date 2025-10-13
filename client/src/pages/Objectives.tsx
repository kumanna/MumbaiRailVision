import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Target } from 'lucide-react';

export default function Objectives() {
  const primaryObjectives = [
    'Develop a comprehensive framework for financial and economic sustainability of suburban railway systems in MMR',
    'Assess detailed service planning and anticipated service delivery over a 10-year horizon',
    'Analyze the integration of AC rolling stock (AC Rakes) across Central and Western Railway operating zones',
    'Study multi-modal coordination between suburban rail and other urban transport modes in the region',
    'Create economic models for long-term viability of suburban rail as a primary urban transport mode',
    'Engage stakeholders across railways, metro, municipal bodies, and urban development departments',
  ];

  const expectedOutcomes = [
    {
      title: 'Financial Sustainability Model',
      description: 'Comprehensive framework ensuring long-term economic viability of suburban rail operations',
    },
    {
      title: 'AC Service Integration',
      description: 'Strategic roadmap for phased deployment of air-conditioned rakes across railway zones',
    },
    {
      title: 'Multi-Modal Coordination',
      description: 'Enhanced integration with BEST, Mumbai Metro, and other transport modes in MMR',
    },
    {
      title: 'Stakeholder Alignment',
      description: 'Collaborative framework involving railways, metro, municipal, and urban development bodies',
    },
    {
      title: 'Service Optimization',
      description: '10-year service delivery plan with anticipated operational improvements',
    },
    {
      title: 'Policy Recommendations',
      description: 'Evidence-based guidelines for sustainable urban rail transport in metropolitan regions',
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
              <h3 className="text-2xl font-bold mb-4">Project Timeline & Vision</h3>
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
                This 2.5-year study, initiated in January 2025, aims to establish a robust framework for financial 
                and economic sustainability of suburban railway operations in Mumbai Metropolitan Region. Over a 
                10-year planning horizon, the research will guide the phased integration of AC rolling stock and 
                multi-modal transport coordination, ensuring suburban rail remains a viable and sustainable mode of 
                urban transport for millions of commuters.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
