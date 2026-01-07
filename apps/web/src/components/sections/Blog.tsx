import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import { Section, SectionHeader } from "./Section";

/**
 * Blog/News Section with latest articles
 */
export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Real Estate Investment Opportunities in 2025",
      excerpt:
        "Discover the most promising markets and property types for investors looking to maximize their returns in the coming year.",
      date: "07 Nov 25",
      readTime: "5 min read",
      author: "Sarah Johnson",
      category: "Investment Tips",
      image: "https://picsum.photos/600/400?random=40",
    },
    {
      id: 2,
      title: "Sustainable Living: The Future of Modern Communities",
      excerpt:
        "Explore how eco-friendly features and sustainable design are reshaping the real estate landscape and creating healthier living environments.",
      date: "07 Nov 25",
      readTime: "4 min read",
      author: "Michael Chen",
      category: "Sustainability",
      image: "https://picsum.photos/600/400?random=41",
    },
    {
      id: 3,
      title: "Navigating the First-Time Home Buying Process",
      excerpt:
        "A comprehensive guide for first-time buyers covering everything from mortgage pre-approval to closing day and beyond.",
      date: "07 Nov 25",
      readTime: "7 min read",
      author: "Emily Rodriguez",
      category: "Buying Guide",
      image: "https://picsum.photos/600/400?random=42",
    },
  ];

  const recentPosts = [
    {
      id: 4,
      title: "Commercial Real Estate Trends to Watch",
      date: "05 Nov 25",
      image: "https://picsum.photos/200/150?random=43",
    },
    {
      id: 5,
      title: "Luxury Property Market Update",
      date: "03 Nov 25",
      image: "https://picsum.photos/200/150?random=44",
    },
    {
      id: 6,
      title: "Rental Market Analysis Q4 2025",
      date: "01 Nov 25",
      image: "https://picsum.photos/200/150?random=45",
    },
  ];

  return (
    <Section id="news" className="bg-muted/30">
      <div className="text-center mb-16">
        <SectionHeader
          subtitle="Latest News"
          title="Insights & Stories From the Real Estate World"
          description="Stay updated with expert tips, market trends, and inspiring stories to guide your property decisions."
          align="center"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Blog Posts */}
        <div className="lg:col-span-2 space-y-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl flex flex-col md:flex-row group"
            >
              {/* Image */}
              <div className="md:w-2/5 aspect-video md:aspect-auto overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="md:w-3/5 p-6 flex flex-col justify-center">
                {/* Category Badge */}
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                    {post.category}
                  </span>
                </div>

                <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{post.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Read More Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all"
                >
                  Read More <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Sidebar - Recent Posts */}
        <div className="space-y-8">
          {/* CTA Box */}
          <div className="bg-charcoal text-off-white p-8 rounded-xl">
            <h3 className="text-2xl font-display font-bold mb-4">
              Step Into the Future of Real Estate With Us
            </h3>
            <p className="text-off-white/80 mb-6">
              Contact us for trusted real estate guidance, quality solutions,
              and opportunities tailored to match your unique needs.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">✓</span>
                <span>Expert Guidance, Trusted market insights.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">✓</span>
                <span>Tailored Solutions, Plans built for you.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">✓</span>
                <span>Exclusive Opportunities, Access hidden deals.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">✓</span>
                <span>Seamless Process Smooth, stress-free steps.</span>
              </li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all"
            >
              Get In Touch
            </a>
          </div>

          {/* Recent Posts */}
          <div className="bg-card p-6 rounded-xl border border-border">
            <h3 className="text-lg font-display font-semibold text-foreground mb-4">
              Recent Posts
            </h3>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <a
                  key={post.id}
                  href="#"
                  className="flex gap-4 group hover:bg-accent/50 -mx-2 px-2 py-2 rounded-lg transition-colors"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-20 h-16 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {post.date}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
