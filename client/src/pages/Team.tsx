import TeamMember from '@/components/TeamMember';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import member1 from '@assets/stock_images/professional_busines_5a68ff68.jpg';
import member2 from '@assets/stock_images/professional_busines_44a86fcd.jpg';
import member3 from '@assets/stock_images/professional_busines_82a437c9.jpg';
import member4 from '@assets/stock_images/professional_busines_1e8d9059.jpg';

export default function Team() {
  const iitbTeam = [
    {
      name: 'Prof. Narayan Rangaraj',
      role: 'Project Investigator',
      institution: 'Industrial Engg & Operations Research',
      image: member1,
      email: 'narayan.rangaraj@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Tom V Mathew',
      role: 'Project Investigator',
      institution: 'Civil Engineering',
      image: member2,
      email: 'tom@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Milind Sohoni',
      role: 'Project Investigator',
      institution: 'Computer Science & Engineering',
      image: member3,
      email: 'milind@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Madhu N. Belur',
      role: 'Project Investigator',
      institution: 'Electrical Engineering',
      image: member4,
      email: 'belur@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Kumar Appaiah',
      role: 'Project Investigator',
      institution: 'Electrical Engineering',
      email: 'kumar.appaiah@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Bharat Adsul',
      role: 'Project Investigator',
      institution: 'Computer Science & Engineering',
      email: 'bharat@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Souvik Banerjee',
      role: 'Project Investigator',
      institution: 'Economics',
      email: 'souvik@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Himanshu Burte',
      role: 'Project Investigator',
      institution: 'Center for Policy Studies',
      email: 'himanshu@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Sangram Nirmale',
      role: 'Project Investigator',
      institution: 'Civil Engineering',
      email: 'sangram@iitb.ac.in',
      linkedin: '#',
    },
    {
      name: 'Prof. Purushottam Kulkarni',
      role: 'Project Investigator',
      institution: 'Computer Science & Engineering',
      email: 'puru@iitb.ac.in',
      linkedin: '#',
    },
  ];

  const mrvcTeam = [
    {
      name: 'MRVC Project Team',
      role: 'Project Sponsor',
      institution: 'Mumbai Railway Vikas Corporation',
      email: 'info@mrvc.gov.in',
      linkedin: '#',
    },
  ];

  const stakeholders = [
    {
      name: 'Central Railway',
      role: 'Operating Zone Partner',
      institution: 'Indian Railways',
      email: 'contact@cr.indianrailways.gov.in',
      linkedin: '#',
    },
    {
      name: 'Western Railway',
      role: 'Operating Zone Partner',
      institution: 'Indian Railways',
      email: 'contact@wr.indianrailways.gov.in',
      linkedin: '#',
    },
    {
      name: 'BEST Undertaking',
      role: 'Transport Coordination',
      institution: 'Municipal Corporation',
      email: 'info@bestundertaking.com',
      linkedin: '#',
    },
    {
      name: 'Mumbai Metro',
      role: 'Metro Coordination',
      institution: 'MMRDA',
      email: 'info@mumbai-metro.com',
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
            <TabsTrigger value="iitb" data-testid="tab-iitb">Project Investigators</TabsTrigger>
            <TabsTrigger value="mrvc" data-testid="tab-mrvc">MRVC</TabsTrigger>
            <TabsTrigger value="stakeholders" data-testid="tab-stakeholders">Stakeholders</TabsTrigger>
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

          <TabsContent value="stakeholders">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stakeholders.map((member) => (
                <TeamMember key={member.name} {...member} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
