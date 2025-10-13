import TeamMember from '@/components/TeamMember';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import member1 from '@assets/stock_images/professional_busines_5a68ff68.jpg';
import member2 from '@assets/stock_images/professional_busines_44a86fcd.jpg';
import member3 from '@assets/stock_images/professional_busines_82a437c9.jpg';
import member4 from '@assets/stock_images/professional_busines_1e8d9059.jpg';

export default function Team() {
  const iitbTeam = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Principal Investigator',
      institution: 'IIT Bombay',
      image: member1,
      email: 'rajesh@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Senior Researcher',
      institution: 'IIT Bombay',
      image: member2,
      email: 'priya@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Dr. Amit Patel',
      role: 'Associate Professor',
      institution: 'IIT Bombay',
      image: member3,
      email: 'amit@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Dr. Sneha Desai',
      role: 'Research Scientist',
      institution: 'IIT Bombay',
      image: member4,
      email: 'sneha@iitb.ac.in',
      linkedin: '#',
    },
  ];

  const mrvcTeam = [
    {
      name: 'Shri Vikram Singh',
      role: 'Project Director',
      institution: 'MRVC',
      email: 'vikram@mrvc.gov.in',
      linkedin: '#',
    },
    {
      name: 'Smt. Anita Rao',
      role: 'Technical Head',
      institution: 'MRVC',
      email: 'anita@mrvc.gov.in',
      linkedin: '#',
    },
    {
      name: 'Shri Rahul Verma',
      role: 'Operations Manager',
      institution: 'MRVC',
      email: 'rahul@mrvc.gov.in',
      linkedin: '#',
    },
    {
      name: 'Smt. Kavita Nair',
      role: 'Safety Coordinator',
      institution: 'MRVC',
      email: 'kavita@mrvc.gov.in',
      linkedin: '#',
    },
  ];

  const researchers = [
    {
      name: 'Arjun Mehta',
      role: 'PhD Scholar',
      institution: 'IIT Bombay',
      email: 'arjun@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Neha Gupta',
      role: 'Research Associate',
      institution: 'IIT Bombay',
      email: 'neha@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Rohan Das',
      role: 'Project Assistant',
      institution: 'MRVC',
      email: 'rohan@mrvc.gov.in',
      linkedin: '#',
    },
    {
      name: 'Pooja Shah',
      role: 'Technical Analyst',
      institution: 'MRVC',
      email: 'pooja@mrvc.gov.in',
      linkedin: '#',
    },
  ];

  return (
    <div className="py-16 md:py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Team
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the dedicated professionals driving innovation in Mumbai's rail infrastructure
          </p>
        </div>

        <Tabs defaultValue="iitb" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12">
            <TabsTrigger value="iitb" data-testid="tab-iitb">IIT Bombay Faculty</TabsTrigger>
            <TabsTrigger value="mrvc" data-testid="tab-mrvc">MRVC Collaborators</TabsTrigger>
            <TabsTrigger value="researchers" data-testid="tab-researchers">Researchers</TabsTrigger>
          </TabsList>

          <TabsContent value="iitb">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {iitbTeam.map((member) => (
                <TeamMember key={member.name} {...member} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mrvc">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mrvcTeam.map((member) => (
                <TeamMember key={member.name} {...member} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="researchers">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {researchers.map((member) => (
                <TeamMember key={member.name} {...member} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
