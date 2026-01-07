import { Quote } from "lucide-react";
import { Section, SectionHeader } from "./Section";

/**
 * Testimonials Section with client reviews
 */
export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote:
        "They guided me through every step with care and professionalism, making the entire journey smooth and enjoyable. I found my dream home faster than I ever imagined.",
      author: "Annie Stanley",
      role: "COO, Horizon Retail Group",
      image: "https://picsum.photos/100/100?random=30",
    },
    {
      id: 2,
      quote:
        "Their market knowledge and attention to detail were truly outstanding, and they always made us feel supported. We felt confident from the very first meeting to the final handover.",
      author: "Claire Morgan",
      role: "Sold His Family Home with Us",
      image: "https://picsum.photos/100/100?random=31",
    },
    {
      id: 3,
      quote:
        "The team delivered exceptional results and made the entire process stress-free from start to finish. It felt like working with a partner who genuinely cared about our success.",
      author: "Michael Lee",
      role: "First-time Home Buyer",
      image: "https://picsum.photos/100/100?random=32",
    },
  ];

  const awards = [
    {
      icon: "🏆",
      title: "Innovation in Real Estate Development",
      description: "Recognizing our forward-thinking approach to building sustainable communities.",
    },
    {
      icon: "⭐",
      title: "Trusted by 200+ Clients",
      description: "On Trustpilot with excellent ratings and reviews.",
    },
    {
      icon: "🌟",
      title: "Best Customer Service",
      description: "Award-winning support team available 24/7.",
    },
  ];

  return (
    <>
      {/* Why Choose Us Section */}
      <Section id="why-us" className="bg-muted/30">
        <div className="text-center mb-16">
          <SectionHeader
            subtitle="Why Choose AtlasGroup"
            title="The Smarter Way to Invest in Real Estate"
            description="Discover how our expertise, integrity, and sustainable vision make us the trusted choice for real estate excellence."
            align="center"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="order-2 lg:order-1">
            <div className="grid md:grid-cols-2 gap-8">
              {awards.map((award, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg"
                >
                  <div className="text-4xl mb-4">{award.icon}</div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                    {award.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {award.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-primary">
                    1
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    Affordable Realty Options
                  </h3>
                  <p className="text-muted-foreground">
                    We provide well-priced properties with high potential, ensuring
                    your investments grow steadily over time.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-primary">
                    2
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    Hassle-Free Process
                  </h3>
                  <p className="text-muted-foreground">
                    We prioritize clear communication and simplicity, making your
                    property journey smooth and stress-free.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-primary">
                    3
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    Expertise You Can Trust
                  </h3>
                  <p className="text-muted-foreground">
                    Our experienced real estate experts guide you through every
                    step with knowledge, care, and dedication.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-primary">
                    4
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                    Building for Long-Term Value
                  </h3>
                  <p className="text-muted-foreground">
                    Every project we develop is built with quality and vision,
                    designed to benefit generations to come.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials">
        <div className="text-center mb-16">
          <SectionHeader
            subtitle="Testimonials"
            title="Real Experiences. Real Results"
            description="Honest words from the people behind our continued success"
            align="center"
          />
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-amber-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-muted-foreground">
              Trusted by 200+ Clients on Trustpilot
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primary/10">
                <Quote size={48} />
              </div>

              {/* Quote */}
              <blockquote className="text-muted-foreground mb-6 relative z-10">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <cite className="not-italic font-semibold text-foreground block">
                    {testimonial.author}
                  </cite>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
