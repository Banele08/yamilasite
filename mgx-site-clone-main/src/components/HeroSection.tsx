import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import heroTech from "@/assets/hero-tech.jpg";
import yamilaProfessional from "@/assets/yamila-professional.png";

const slides = [
  {
    id: 1,
    image: yamilaProfessional,
    alt: "Yamila Technologies professional"
  },
  {
    id: 2,
    image: heroTech,
    alt: "Modern tech infrastructure"
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/2881224/pexels-photo-2881224.jpeg",
    alt: "Technology workspace"
  },
  {
    id: 4,
    image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg",
    alt: "Digital transformation"
  }
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden mt-16">
      {/* Background slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/20 backdrop-blur-sm text-white hover:bg-background/40 rounded-full p-3 transition-all z-10"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/20 backdrop-blur-sm text-white hover:bg-background/40 rounded-full p-3 transition-all z-10"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-primary' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Content overlay */}
      <div className="container px-4 py-20 relative z-10">
        <div className="max-w-2xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
                Welcome to<br />
                <span className="text-primary">Yamila</span><br />
                <span className="text-primary">Technologies</span>
              </h1>
              
              <p className="text-lg text-white/90 max-w-2xl leading-relaxed">
                At Yamila, our mission is to harness cutting-edge tools and forward-thinking strategies to drive transformation across African sectors. We specialize in custom software development, IT infrastructure solutions, cybersecurity, AI integration, Managed IT Infrastructure Support and Services, and digital transformation consulting, offering scalable solutions designed specifically for the African market but built to compete globally.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="hero" className="group" asChild>
                <a href="/services">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button variant="techOutline" size="hero" asChild>
                <a href="/services">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};