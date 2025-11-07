"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { EnergyParticles } from "@/components/energy-particles";
import {
  ArrowRight,
  Zap,
  Leaf,
  Cpu,
  Target,
  TrendingUp,
  Shield,
  MessageSquare,
  Factory,
  Building2,
  Home,
  Tractor,
  TowerControl,
  Server,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  // Data for Core Strengths with background images
  const coreStrengths = [
    {
      icon: <Zap size={28} />,
      title: "Innovation",
      desc: "Cutting-edge tech",
      bgImage:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    },
    {
      icon: <Leaf size={28} />,
      title: "Zero Emissions",
      desc: "100% clean energy",
      bgImage:
        "https://t3.ftcdn.net/jpg/04/96/42/88/360_F_496428816_9atc5a7SOBnGrmofyb4bWWaSXGdNVxFQ.jpg",
    },
    {
      icon: <Cpu size={28} />,
      title: "Smart Integration",
      desc: "AI-powered solutions",
      bgImage:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    },
    {
      icon: <Target size={28} />,
      title: "Efficiency",
      desc: "Maximum performance",
      bgImage:
        "https://img.etimg.com/thumb/width-1200,height-900,imgsize-139302,resizemode-75,msid-105584023/industry/renewables/india-on-path-to-triple-renewable-energy-capacity-by-2030-but-faces-financing-hurdle-report.jpg",
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Proven Results",
      desc: "50+ successful projects",
      bgImage:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    },
    {
      icon: <Shield size={28} />,
      title: "24/7 Support",
      desc: "Reliable maintenance",
      bgImage:
        "https://www.teledirect.com/wp-content/uploads/shutterstock_380857312-1.jpg",
    },
  ];

  // Data for Industries with icons - UPDATED ICONS
  const industries = [
    {
      name: "Manufacturing",
      icon: (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Factory className="h-8 w-8 text-emerald-600" />
        </div>
      ),
    },
    {
      name: "Commercial",
      icon: (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Building2 className="h-8 w-8 text-emerald-600" />
        </div>
      ),
    },
    {
      name: "Residential",
      icon: (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Home className="h-8 w-8 text-emerald-600" />
        </div>
      ),
    },
    {
      name: "Agriculture",
      icon: (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Tractor className="h-8 w-8 text-emerald-600" />
        </div>
      ),
    },
    {
      name: "Telecom",
      icon: (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <TowerControl className="h-8 w-8 text-emerald-600" />
        </div>
      ),
    },
    {
      name: "IT Parks",
      icon: (
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <Server className="h-8 w-8 text-emerald-600" />
        </div>
      ),
    },
  ];

  // Data for Testimonials
  const testimonials = [
    {
      quote:
        "Shakti's solutions reduced our energy costs by 60% while eliminating our carbon footprint. A true game-changer for our manufacturing unit.",
      author: "Ravi Kumar",
      company: "Director, Telangana Manufacturing",
    },
    {
      quote:
        "The reliability and support from the Shakti team is unmatched. They are not just vendors; they are true partners in our sustainability journey.",
      author: "Priya Sharma",
      company: "Manager, Commercial Complex, Hyderabad",
    },
    {
      quote:
        "From the initial consultation to the final installation, the process was seamless. The system has exceeded our performance expectations.",
      author: "Anil Reddy",
      company: "Owner, Agricultural Cooperative",
    },
  ];

  // Data for Blog Posts
  const blogPosts = [
    {
      image:
        "https://ecdn6.globalso.com/public/img/2025-08-25/5064246535_0.png",
      category: "Technology",
      title: "The Future is Magnetic: How Our New Generators Work",
      excerpt:
        "Dive deep into the science behind our revolutionary magnetic power systems and what makes them so efficient.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
      category: "Sustainability",
      title: "5 Ways Your Business Can Benefit From Green Energy",
      excerpt:
        "Beyond just saving the planet, switching to renewable energy can significantly boost your bottom line.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1454779132693-e5cd0a216ed3?q=80&w=2070&auto=format&fit=crop",
      category: "Case Study",
      title: "Powering Agriculture: A Success Story in Rural India",
      excerpt:
        "Learn how we helped a large agricultural cooperative go completely off-grid, increasing their productivity.",
    },
  ];

  return (
    <>
      <Navigation />
      <main className="pt-16 bg-white">
        {/* HERO SECTION */}
        <section className="text-white flex items-center justify-center relative overflow-hidden py-24 lg:py-15">
          <video
            src="/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute w-full h-full inset-0 object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <EnergyParticles />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <p className="font-semibold text-lg mb-4 text-emerald-400">
                Powering a Greener Tomorrow
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight text-balance bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-300">
                Engineering the Future of Clean Energy
              </h1>
              <p className="text-xl text-white/70 mb-12 leading-relaxed max-w-3xl mx-auto">
                Shakti harnesses magnetic and renewable forces to build a
                sustainable, smarter, and cleaner world.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/products"
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-bold shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-300 flex items-center gap-2 transform hover:scale-105"
                >
                  Explore Solutions <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SHAKTI SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:pr-10">
                <p className="text-emerald-600 font-semibold mb-3 tracking-wide">
                  Who We Are
                </p>
                <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
                  About Shakti
                </h2>
                <p className="text-slate-700 mb-6 leading-relaxed text-lg">
                  Based in Hyderabad, India, Shakti Renewable Energy pioneers
                  clean energy solutions through advanced magnetic and renewable
                  power systems.
                </p>
                <p className="text-slate-600 mb-10 leading-relaxed">
                  We're committed to making sustainable energy accessible,
                  affordable, and scalable for industries and communities
                  worldwide.
                </p>
                <Link
                  href="/about"
                  className="inline-block px-8 py-4 bg-[#00c996] text-white rounded-full font-bold hover:bg-[#00b386] transition-colors transform hover:scale-105 shadow-lg shadow-emerald-500/20"
                >
                  Read Our Story
                </Link>
              </div>
              <div className="relative h-[30rem] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/renewable-energy-engineers-and-turbines.jpg"
                  alt="Shakti engineers with wind turbines"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CORE STRENGTHS SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-emerald-600 font-semibold mb-3 tracking-wide">
                Why Choose Us
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
                Our Core Strengths
              </h2>
              <p className="text-slate-600 text-lg">
                Building tomorrow's energy infrastructure with today's best
                technology.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreStrengths.map((item) => (
                <div
                  key={item.title}
                  className="relative h-80 rounded-2xl shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-all duration-300"
                >
                  <img
                    src={item.bgImage}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/30"></div>
                  <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-6 text-white">
                    <div className="mb-4 text-emerald-400">{item.icon}</div>
                    <h3 className="font-bold text-2xl mb-2">{item.title}</h3>
                    <p className="text-slate-300">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVING INDUSTRIES SECTION - UPDATED UI */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-emerald-600 font-semibold mb-3 tracking-wide">
                Our Reach
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
                Serving Multiple Industries
              </h2>
              <p className="text-slate-600 text-lg">
                From manufacturing to agriculture, we power progress across all
                sectors.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
              {industries.map((industry) => (
                <div
                  key={industry.name}
                  className="group flex cursor-pointer flex-col items-center rounded-2xl border border-transparent bg-slate-50/70 p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100"
                >
                  {industry.icon}
                  <h3 className="text-lg font-bold text-slate-900">
                    {industry.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION - UPDATED UI */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-emerald-600 font-semibold mb-3 tracking-wide">
                Client Voices
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
                What Our Partners Say
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex flex-col rounded-2xl bg-white p-8 shadow-xl"
                >
                  <div className="flex-grow">
                    <MessageSquare className="mb-6 h-12 w-12 text-emerald-400" />
                    <p className="text-lg italic text-slate-700">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className="mt-8 border-t border-slate-200 pt-6">
                    <p className="font-bold text-slate-900">
                      {testimonial.author}
                    </p>
                    <p className="text-sm font-medium text-emerald-600">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLOGS SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-emerald-600 font-semibold mb-3 tracking-wide">
                Our Insights
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
                Latest News & Articles
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden group border border-slate-200"
                >
                  <div className="overflow-hidden h-56">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-semibold text-emerald-600 mb-2">
                      {post.category}
                    </p>
                    <h3 className="text-xl font-bold text-slate-800 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                    <Link
                      href="#"
                      className="font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      Read More <ArrowRight className="inline w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
