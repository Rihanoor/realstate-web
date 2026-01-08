import { Link } from "react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Hero section with image slider and main CTAs
 */
export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1920&auto=format&fit=crop",
      title: "Architecting Legacies in Modern Living",
      subtitle: "Signature Developments Crafted with Uncompromising Precision",
      description:
        "We curate extraordinary spaces that blend timeless aesthetics with forward-thinking urban design, creating more than just homes—we create landmarks.",
    },
    {
      image: "https://images.unsplash.com/photo-1600607687940-4e2a09695d51?q=80&w=1920&auto=format&fit=crop",
      title: "Where Sophistication Meets the Horizon",
      subtitle: "Redefining Luxury Real Estate Through Global Expertise",
      description:
        "Experience a portfolio of exclusive properties designed for those who seek the exceptional. From metropolitan towers to coastal enclaves.",
    },
    {
      image: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=1920&auto=format&fit=crop",
      title: "Sustainable Enclaves for Generations",
      subtitle: "Visionary Spaces Built for a Conscious Tomorrow",
      description:
        "We are pioneering the next era of development by integrating regenerative technologies with world-class architecture to foster thriving communities.",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background Slides */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="overflow-hidden">
              <div
                className="transform transition-transform duration-700"
                style={{
                  transform: currentSlide === 0 ? "translateY(0)" : "translateY(100%)",
                }}
              >
                <p className="text-primary font-semibold text-lg mb-4">
                  {slides[currentSlide].subtitle}
                </p>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white mb-6 leading-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl text-off-white/90 mb-8 max-w-2xl">
              {slides[currentSlide].description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-xl hover:-translate-y-1"
              >
                Explore Projects
                <ArrowRight size={20} />
              </Link>
              <Link
                to="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-charcoal transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-8 right-8 flex items-center gap-4 z-20">
        {/* Slide Indicators */}
        <div className="hidden md:flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-12 h-1 rounded-full transition-all ${index === currentSlide ? "bg-primary" : "bg-white/30"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/20"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/20"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
