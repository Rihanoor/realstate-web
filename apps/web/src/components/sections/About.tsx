import { Building2, TrendingUp, Shield, Home } from "lucide-react";
import { Section, SectionHeader } from "./Section";

/**
 * About Section with services grid and feature highlights
 */
export default function About() {
  const services = [
    {
      icon: Building2,
      title: "Property Buying & Selling",
      description:
        "We make buying and selling properties seamless, transparent, and secure. Our team ensures every transaction is handled with professionalism and care.",
      features: [
        "Residential Property Sales",
        "Property Listings & Marketing",
        "Buyer & Seller Representation",
      ],
    },
    {
      icon: TrendingUp,
      title: "Real Estate Investment",
      description:
        "We provide expert investment strategies designed to maximize returns and minimize risks. From first-time investors to seasoned professionals.",
      features: [
        "Rental Property Consulting",
        "Market Research & Analysis",
        "Portfolio Diversification",
      ],
    },
    {
      icon: Shield,
      title: "Property Management",
      description:
        "Our property management services keep your investments profitable and worry-free. We handle day-to-day operations so you can enjoy steady income.",
      features: [
        "Tenant Screening & Leasing",
        "Rent Collection & Accounting",
        "Maintenance & Repairs",
      ],
    },
    {
      icon: Home,
      title: "Comprehensive Solutions",
      description:
        "We provide end-to-end real estate solutions that make buying, selling, and investing seamless and stress-free.",
      features: [
        "Premium properties in prime locations",
        "Transparent process with no hidden costs",
        "Expert consulting tailored to your goals",
      ],
    },
  ];

  const features = [
    {
      icon: "🏢",
      title: "Premium Properties",
      description: "Handpicked properties in prime U.S. locations",
    },
    {
      icon: "💎",
      title: "Transparent Process",
      description: "No hidden costs, clear communication throughout",
    },
    {
      icon: "📊",
      title: "Expert Consulting",
      description: "Tailored strategies to meet your investment goals",
    },
    {
      icon: "🌱",
      title: "Sustainable Standards",
      description: "Modern construction with environmental responsibility",
    },
    {
      icon: "📈",
      title: "Long-term Value",
      description: "Properties designed for strong investment returns",
    },
    {
      icon: "🤝",
      title: "Trusted Partnership",
      description: "A decade of experience building lasting relationships",
    },
  ];

  return (
    <>
      {/* About Section */}
      <Section id="about" className="bg-muted/30">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              subtitle="About AtlasGroup"
              title="Transforming Communities with Passion, Expertise, and Trusted Partnerships"
              description="AtlasGroup Real Estate manages real estate around the globe and prioritizes making a positive impact in the communities where we operate."
              className="mb-8"
            />
            <p className="text-muted-foreground text-lg mb-6">
              We are dedicated to implementing sustainable solutions that reduce
              environmental impact while collaborating with our partners, tenants,
              and local neighborhoods to bring our properties to life, creating
              lasting value and inspiring communities for future generations.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {features.slice(0, 4).map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <span className="text-3xl">{feature.icon}</span>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/800/600?random=10"
                alt="Modern real estate building"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 bg-card rounded-xl p-6 shadow-xl max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-3xl font-display font-bold text-primary">
                    10+
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Years of</p>
                  <p className="text-muted-foreground">Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services" className="bg-background">
        <div className="text-center mb-16">
          <SectionHeader
            subtitle="What We Offer"
            title="Comprehensive Property Solutions"
            description="We provide end-to-end real estate solutions that make buying, selling, and investing seamless and stress-free."
            align="center"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                <service.icon
                  size={28}
                  className="text-primary group-hover:text-primary-foreground transition-colors duration-300"
                />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="text-primary mt-1">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Features Banner */}
      <Section className="bg-charcoal text-off-white">
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <span className="text-4xl mb-3 block">{feature.icon}</span>
              <h4 className="font-semibold mb-2">{feature.title}</h4>
              <p className="text-sm text-off-white/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
