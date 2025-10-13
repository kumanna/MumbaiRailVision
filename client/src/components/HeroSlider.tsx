import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import metroImage from '@assets/stock_images/modern_metro_train_i_e3a6fd14.jpg';
import infrastructureImage from '@assets/stock_images/railway_infrastructu_819eb778.jpg';
import cityImage from '@assets/stock_images/city_skyline_urban_t_11b56412.jpg';

const slides = [
  {
    image: metroImage,
    title: 'Financial & Economic Sustainability',
    subtitle: 'A comprehensive 2.5-year study of suburban railway systems in Mumbai Metropolitan Region',
  },
  {
    image: infrastructureImage,
    title: 'AC Rolling Stock Deployment',
    subtitle: 'Strategic planning for air-conditioned rake services across Central and Western Railway zones',
  },
  {
    image: cityImage,
    title: 'Integrated Urban Transport',
    subtitle: 'Collaborative research between MRVC and IIT Bombay for sustainable mobility',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[60vh] md:h-[80vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6 max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="default" data-testid="button-explore-project">
                  Explore Project
                </Button>
                <Button size="lg" variant="outline" className="bg-background/20 backdrop-blur-sm border-white/30 text-white hover:bg-background/30" data-testid="button-learn-more">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/20 backdrop-blur-sm border border-white/30 text-white hover:bg-background/30"
        onClick={prevSlide}
        data-testid="button-prev-slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/20 backdrop-blur-sm border border-white/30 text-white hover:bg-background/30"
        onClick={nextSlide}
        data-testid="button-next-slide"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
            }`}
            data-testid={`indicator-slide-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
