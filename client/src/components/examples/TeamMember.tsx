import TeamMember from '../TeamMember';
import memberImage from '@assets/stock_images/professional_busines_5a68ff68.jpg';

export default function TeamMemberExample() {
  return (
    <div className="p-8 max-w-sm">
      <TeamMember
        name="Dr. Rajesh Kumar"
        role="Principal Investigator"
        institution="IIT Bombay"
        image={memberImage}
        email="rajesh@iitb.ac.in"
        linkedin="https://linkedin.com"
      />
    </div>
  );
}
