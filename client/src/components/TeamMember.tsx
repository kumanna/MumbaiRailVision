import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TeamMemberProps {
  name: string;
  role: string;
  institution: string;
  image?: string;
  email?: string;
  linkedin?: string;
}

export default function TeamMember({ name, role, institution, image, email, linkedin }: TeamMemberProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="hover-elevate transition-all duration-300" data-testid={`card-team-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="pt-6 text-center">
        <Avatar className="w-24 h-24 mx-auto mb-4">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="text-lg">{initials}</AvatarFallback>
        </Avatar>
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground mb-1">{role}</p>
        <p className="text-xs text-muted-foreground mb-4">{institution}</p>
        <div className="flex gap-2 justify-center">
          {email && (
            <Button size="icon" variant="ghost" data-testid={`button-email-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              <Mail className="h-4 w-4" />
            </Button>
          )}
          {linkedin && (
            <Button size="icon" variant="ghost" data-testid={`button-linkedin-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              <Linkedin className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
