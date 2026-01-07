import type { Route } from "./+types/_index";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Counter from "../components/sections/Counter";
import Projects from "../components/sections/Projects";
import Testimonials from "../components/sections/Testimonials";
import Blog from "../components/sections/Blog";
import Footer from "../components/sections/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AtlasGroup - Your Trusted Partner in Real Estate Excellence" },
    {
      name: "description",
      content:
        "AtlasGroup Real Estate manages real estate around the globe and prioritizes making a positive impact in the communities where we operate.",
    },
  ];
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Counter />
      <Projects />
      <Testimonials />
      <Blog />
      <Footer />
    </main>
  );
}
