"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Zap,
  Cpu,
  Leaf,
  Radio,
  BarChart3,
  TrendingUp,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  Infinity,
} from "lucide-react";
import Link from "next/link";

export default function TechnologyPage() {
  const coreTechnologies = [
    {
      icon: <Zap className="h-8 w-8 text-white" />,
      title: "Magnetic Energy Systems",
      desc: "Harnessing rotational forces for unparalleled energy efficiency and sustainability.",
      bgImage:
        "https://ecdn6.globalso.com/public/img/2025-08-25/5064246535_0.png",
    },
    {
      icon: <Leaf className="h-8 w-8 text-white" />,
      title: "Hybrid Renewable Modules",
      desc: "Integrating solar and wind into intelligent systems that adapt to environmental conditions.",
      bgImage:
        "https://d382rz2cea0pah.cloudfront.net/wp-content/uploads/2023/10/Picture1.png",
    },
    {
      icon: <Cpu className="h-8 w-8 text-white" />,
      title: "AI-Powered Smart Grid",
      desc: "An AI-driven platform that intelligently distributes power and optimizes network performance.",
      bgImage:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    },
    {
      icon: <Radio className="h-8 w-8 text-white" />,
      title: "IoT-Enabled Monitoring",
      desc: "Real-time sensor networks providing diagnostics for predictive maintenance and peak performance.",
      bgImage:
        "https://s3.amazonaws.com/s3-biz4intellia/images/Role-of-IoT-in-Bettering-Crop-Health-Management-img.jpg",
    },
  ];

  // UPDATED: Added icon components with specific sizes for the new UI
  const advantages = [
    { icon: <TrendingUp className="h-5 w-5" />, title: "Unmatched Efficiency" },
    {
      icon: <SlidersHorizontal className="h-5 w-5" />,
      title: "Modular & Scalable",
    },
    { icon: <Zap className="h-5 w-5" />, title: "Lower Operational Costs" },
    { icon: <Cpu className="h-5 w-5" />, title: "Smart Integration Ready" },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Enhanced Reliability",
    },
    { icon: <Infinity className="h-5 w-5" />, title: "Extended Lifespan" },
  ];

  const comparisonData = [
    {
      feature: "Energy Efficiency",
      shakti: "Up to 95%",
      traditional: "75-85%",
    },
    {
      feature: "System Lifespan",
      shakti: "25+ Years",
      traditional: "10-15 Years",
    },
    {
      feature: "Maintenance",
      shakti: "Minimal & Predictive",
      traditional: "Frequent & Reactive",
    },
    {
      feature: "Carbon Emissions",
      shakti: "Zero",
      traditional: "Varies (Low to High)",
    },
    {
      feature: "Scalability",
      shakti: "Highly Modular",
      traditional: "Limited Flexibility",
    },
  ];

  return (
    <>
      <Navigation />
      <main className="pt-16 bg-white">
        {/* HERO SECTION */}
        <section className="relative flex items-center justify-center text-center text-white py-24 lg:py-32">
          <div className="absolute inset-0">
            <img
              src="/smart-city-energy.jpg"
              alt="Smart city with green energy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 to-slate-900/80"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
            <p className="font-semibold text-emerald-300 mb-2 text-lg">
              The Future of Power
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-balance">
              Technology That Powers Tomorrow
            </h1>
            <p className="text-xl text-slate-200/90 leading-relaxed max-w-3xl mx-auto">
              We engineer advanced magnetic and renewable innovations built for
              peak performance, unparalleled reliability, and a sustainable
              planet.
            </p>
          </div>
        </section>

        {/* CORE TECHNOLOGIES SECTION - WHITE BACKGROUND */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Our Core Technologies
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                The four pillars of our innovation that set us apart from the
                rest.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {coreTechnologies.map((tech) => (
                <div
                  key={tech.title}
                  className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-2xl p-8 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <img
                    src={tech.bgImage}
                    alt={tech.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="relative z-10">
                    <div className="mb-4">{tech.icon}</div>
                    <h3 className="text-2xl font-bold mb-2">{tech.title}</h3>
                    <p className="text-slate-200 leading-relaxed">
                      {tech.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KEY ADVANTAGES SECTION - UPDATED UI */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Key Advantages of Our Technology
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Engineered for superiority in every aspect.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {advantages.map((advantage) => (
                <div
                  key={advantage.title}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-all hover:border-emerald-300 hover:shadow-sm"
                >
                  <div className="text-emerald-500">{advantage.icon}</div>
                  <h3 className="font-medium text-slate-700">
                    {advantage.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON TABLE SECTION - UPDATED UI */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                How We Compare
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                A clear look at why our solutions lead the market.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-sm">
                  <tr>
                    <th className="p-5 font-semibold text-slate-700">
                      Feature
                    </th>
                    <th className="p-5 text-center font-semibold text-slate-700">
                      Shakti Energy
                    </th>
                    <th className="p-5 text-center font-semibold text-slate-500">
                      Traditional Systems
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparisonData.map((row) => (
                    <tr key={row.feature}>
                      <td className="p-5 font-medium text-slate-800">
                        {row.feature}
                      </td>
                      <td className="p-5 text-center font-bold text-emerald-700 bg-emerald-50">
                        {row.shakti}
                      </td>
                      <td className="p-5 text-center text-slate-600">
                        {row.traditional}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* R&D SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Future-Focused R&D
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  We invest heavily in research and development to stay at the
                  forefront of renewable energy. Our dedicated R&D team
                  collaborates with leading institutions to develop
                  next-generation solutions that will power the world of
                  tomorrow.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-bold shadow-lg shadow-emerald-500/20 hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Explore Partnerships <ArrowRight size={20} />
                </Link>
              </div>
              <div className="h-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
                  alt="Research and Development"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
