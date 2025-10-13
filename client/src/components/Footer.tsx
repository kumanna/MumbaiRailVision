import { Link } from 'wouter';
import { Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import iitbLogo from '@assets/iitb logo_1760346343134.jpeg';
import mrvcLogo from '@assets/MRVC logo_1760346343137.jpeg';

export default function Footer() {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/features', label: 'Project Features' },
    { path: '/objectives', label: 'Objectives' },
    { path: '/team', label: 'Team' },
    { path: '/updates', label: 'Updates' },
    { path: '/contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  return (
    <footer className="border-t bg-card mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path}>
                    <Button variant="ghost" className="h-auto p-0 hover:bg-transparent text-muted-foreground hover:text-foreground" data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      {link.label}
                    </Button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid={`button-social-${social.label.toLowerCase()}`}
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Partners</h3>
            <div className="flex items-center gap-4">
              <img src={iitbLogo} alt="IIT Bombay" className="h-12 object-contain" />
              <img src={mrvcLogo} alt="MRVC" className="h-12 object-contain" />
            </div>
          </div>
        </div>

        <div className="border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 MRVC-IITB Collaborative Project. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <button className="hover:text-foreground transition-colors" data-testid="link-privacy">
                Privacy Policy
              </button>
              <button className="hover:text-foreground transition-colors" data-testid="link-terms">
                Terms of Use
              </button>
              <button className="hover:text-foreground transition-colors" data-testid="link-disclaimer">
                Disclaimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
