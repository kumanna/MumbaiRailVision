import { Zap } from 'lucide-react';
import FeatureCard from '../FeatureCard';

export default function FeatureCardExample() {
  return (
    <div className="p-8 max-w-md">
      <FeatureCard
        icon={Zap}
        title="Advanced Technology"
        description="Cutting-edge solutions for modern urban rail infrastructure and passenger experience enhancement."
      />
    </div>
  );
}
