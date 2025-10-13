import UpdateCard from '../UpdateCard';
import infrastructureImage from '@assets/stock_images/railway_infrastructu_819eb778.jpg';

export default function UpdateCardExample() {
  return (
    <div className="p-8 max-w-md">
      <UpdateCard
        title="New Research Publication on Metro Safety Systems"
        date="October 1, 2025"
        category="Publication"
        description="Our team has published groundbreaking research on advanced safety mechanisms for metropolitan rail systems in the International Journal of Transportation."
        image={infrastructureImage}
      />
    </div>
  );
}
