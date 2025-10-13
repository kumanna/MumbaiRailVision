import ContactForm from '@/components/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      details: ['Department of Industrial Engineering', 'and Operations Research (IEOR)', 'IIT Bombay, Powai, Mumbai - 400076'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 99874 66279 (Prof. Madhu N. Belur)'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['mrvcproject@ee.iitb.ac.in', 'belur@iitb.ac.in', 'narayan.rangaraj@iitb.ac.in'],
    },
    {
      icon: Clock,
      title: 'Contact Persons',
      details: ['Prof. Narayan Rangaraj', 'Prof. Madhu N. Belur'],
    },
  ];

  return (
    <div className="py-16 md:py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch with our team for inquiries, collaborations, or more information
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            
            {contactInfo.map((info) => (
              <Card key={info.title} className="hover-elevate transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{info.title}</h3>
                      {info.details.map((detail, index) => (
                        <p key={index} className="text-muted-foreground text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="bg-primary/5">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Stakeholder Engagement</h3>
                <p className="text-muted-foreground text-sm">
                  This project involves collaborative engagement with Central Railways, Western Railways, 
                  MRVC, BEST undertaking, MMRDA, Mumbai Metro, and urban development departments across 
                  Mumbai, Navi Mumbai, and the MMR region. For inquiries, please contact the project team 
                  at mrvcproject@ee.iitb.ac.in
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
