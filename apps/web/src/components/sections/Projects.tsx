import { useState } from "react";
import { MapPin, Maximize, Bath, Bed, ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "./Section";

/**
 * Projects/Properties Section with filterable property cards
 */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "residential", label: "Residential" },
    { id: "commercial", label: "Commercial" },
    { id: "villa", label: "Villa" },
  ];

  const projects = [
    {
      id: 1,
      title: "Riverside Luxury Residences",
      category: "residential",
      location: "245 Riverside Drive, Miami, FL",
      size: "120,000 sq ft",
      type: "Villa",
      status: "Under Construction",
      statusColor: "bg-primary",
      image: "https://picsum.photos/600/400?random=20",
      features: { beds: 4, baths: 3, area: "3,500" },
      badge: "Smart Layouts, Green Spaces",
    },
    {
      id: 2,
      title: "Green Valley Villas",
      category: "villa",
      location: "890 Greenway Road, Austin, TX",
      size: "80,000 sq ft",
      type: "Villa",
      status: "Prepare",
      statusColor: "bg-amber-500",
      image: "https://picsum.photos/600/400?random=21",
      features: { beds: 5, baths: 4, area: "4,200" },
      badge: "Future-Ready Spaces",
    },
    {
      id: 3,
      title: "Sunrise Mixed-Use Complex",
      category: "commercial",
      location: "560 Ocean Boulevard, Los Angeles, CA",
      size: "220,000 sq ft",
      type: "Residential",
      status: "Prepare",
      statusColor: "bg-amber-500",
      image: "https://picsum.photos/600/400?random=22",
      features: { beds: 3, baths: 2, area: "2,800" },
      badge: "Sustainable Design",
    },
    {
      id: 4,
      title: "Oakwood Modern Villa",
      category: "villa",
      location: "560 Ocean Boulevard, Los Angeles, CA",
      size: "20,000 sq ft",
      type: "Villa",
      status: "Under Construction",
      statusColor: "bg-primary",
      image: "https://picsum.photos/600/400?random=23",
      features: { beds: 6, baths: 5, area: "5,500" },
      badge: "Timeless Aesthetics, Modern Comfort",
    },
    {
      id: 5,
      title: "Metropolitan Heights",
      category: "residential",
      location: "123 Downtown Ave, New York, NY",
      size: "150,000 sq ft",
      type: "Residential",
      status: "Completed",
      statusColor: "bg-green-500",
      image: "https://picsum.photos/600/400?random=24",
      features: { beds: 2, baths: 2, area: "1,800" },
      badge: "Urban Living Redefined",
    },
    {
      id: 6,
      title: "Harbor View Towers",
      category: "commercial",
      location: "789 Harbor St, Seattle, WA",
      size: "180,000 sq ft",
      type: "Commercial",
      status: "Under Construction",
      statusColor: "bg-primary",
      image: "https://picsum.photos/600/400?random=25",
      features: { beds: 0, baths: 0, area: "15,000" },
      badge: "Waterfront Excellence",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <Section id="projects">
      <div className="text-center mb-12">
        <SectionHeader
          subtitle="Our Portfolio"
          title="Building the Future, One Project at a Time"
          description="Showcasing impactful projects that combine architectural innovation with thoughtful community planning and long-term investment value."
          align="center"
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                activeFilter === filter.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Status Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className={`${project.statusColor} text-white text-xs font-semibold px-3 py-1.5 rounded-full`}
                >
                  {project.status}
                </span>
              </div>
              {/* Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
                  {project.badge}
                </span>
              </div>
              {/* Quick View Button */}
              <button className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground">
                <Maximize size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <MapPin size={16} />
                <span>{project.location}</span>
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              {/* Features */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4 pb-4 border-b border-border">
                {project.features.beds > 0 && (
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{project.features.beds} Beds</span>
                  </div>
                )}
                {project.features.baths > 0 && (
                  <div className="flex items-center gap-1">
                    <Bath size={16} />
                    <span>{project.features.baths} Baths</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Maximize size={16} />
                  <span>{project.features.area} sq ft</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Size</p>
                  <p className="font-semibold text-foreground">{project.size}</p>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  View Details <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <p className="text-lg text-muted-foreground mb-6">
          Interested in learning more about our projects?
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5"
        >
          Explore Full Portfolio
          <ArrowRight size={20} />
        </a>
      </div>
    </Section>
  );
}
