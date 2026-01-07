import { useEffect, useState, useRef } from "react";

/**
 * Animated Counter Component
 */
interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ end, suffix = "", prefix = "", duration = 2000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-display font-bold text-primary">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </div>
  );
}

/**
 * Counter/Stats Section with animated numbers
 */
export default function Counter() {
  const stats = [
    { end: 15, suffix: "+", label: "Years Experience", icon: "🏆" },
    { end: 500, suffix: "+", label: "Projects Completed", icon: "🏗️" },
    { end: 350, suffix: "+", label: "Happy Clients", icon: "😊" },
    { end: 50, suffix: "+", label: "Expert Team Members", icon: "👥" },
  ];

  return (
    <section className="bg-charcoal text-off-white py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Real Estate Investments Successfully Managed
          </h2>
          <p className="text-lg text-off-white/70 max-w-2xl mx-auto">
            Building trust through excellence and delivering lasting value to our clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="mb-4 text-6xl group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              <p className="text-lg font-medium mt-2 text-off-white/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
