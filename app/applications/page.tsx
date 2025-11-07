"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Factory,
  Home,
  Leaf,
  Building2,
  Ship,
  Radio,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ApplicationsPage() {
  // Added background images for each application
  const applications = [
    {
      icon: <Factory className="h-8 w-8 text-white" />,
      title: "Manufacturing",
      desc: "Powering heavy industrial operations with reliable, scalable, and cost-effective renewable energy.",
      bgImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_IJw8v9C-ZZx4y8pP54aPCdqjsPkbp4mdlw&s",
    },
    {
      icon: <Building2 className="h-8 w-8 text-white" />,
      title: "Commercial Spaces",
      desc: "Helping office buildings, malls, and commercial complexes achieve their net-zero energy goals.",
      bgImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7WsLBJ0yIiO1NlrIhc0uNKSkW7PfltLMg_w&s",
    },
    {
      icon: <Home className="h-8 w-8 text-white" />,
      title: "Residential Communities",
      desc: "Providing sustainable home energy solutions for modern living and complete energy independence.",
      bgImage:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop",
    },
    {
      icon: <Leaf className="h-8 w-8 text-white" />,
      title: "Agriculture",
      desc: "Empowering farms and rural communities with clean energy for irrigation, processing, and more.",
      bgImage:
        "https://miro.medium.com/v2/resize:fit:1126/1*uhvHrVGgo6W_hElFv8p7qA.jpeg",
    },
    {
      icon: <Radio className="h-8 w-8 text-white" />,
      title: "Telecommunications",
      desc: "Ensuring uninterrupted uptime for critical communication infrastructure with reliable power.",
      bgImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQpeaSsleHEviFDGZtkv1IeEHraETCmuhUIA&s",
    },
    {
      icon: <Ship className="h-8 w-8 text-white" />,
      title: "Marine & Offshore",
      desc: "Delivering cutting-edge, resilient power solutions for ocean-based operations and vessels.",
      bgImage:
        "https://brazilenergyinsight.com/wp-content/uploads/2024/01/fpso_marechal_duque_de_caxias_2.jpg",
    },
  ];

  const successStories = [
    {
      stat: "50%",
      description: "Energy Cost Reduction",
      project: "Industrial Complex",
      location: "Telangana, India",
    },
    {
      stat: "500+",
      description: "Farmers Empowered",
      project: "Agricultural Initiative",
      location: "Andhra Pradesh, India",
    },
    {
      stat: "100%",
      description: "Carbon Neutral Since 2023",
      project: "Commercial Building",
      location: "Hyderabad, India",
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
              alt="Smart city with energy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 to-slate-900/80"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-balance">
              Transforming Industries Through Renewable Power
            </h1>
            <p className="text-xl text-slate-200/90 leading-relaxed max-w-3xl mx-auto">
              From manufacturing and agriculture to smart cities, we fuel
              cleaner, more efficient progress across every sector.
            </p>
          </div>
        </section>

        {/* REAL-WORLD APPLICATIONS SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Powering Every Sector
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                Our versatile technology is engineered to meet the unique energy
                demands of diverse industries.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {applications.map((app) => (
                <div
                  key={app.title}
                  className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-2xl p-8 text-white shadow-lg"
                >
                  <img
                    src={app.bgImage}
                    alt={app.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="relative z-10">
                    <div className="mb-4">{app.icon}</div>
                    <h3 className="text-2xl font-bold mb-2">{app.title}</h3>
                    <p className="text-slate-200 leading-relaxed">{app.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SUCCESS STORIES SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Proven Impact: Our Success Stories
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Real-world results that demonstrate the power and reliability of
                our solutions.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {successStories.map((story, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-transparent transition-all duration-300 hover:border-emerald-300 hover:shadow-emerald-100 hover:-translate-y-2"
                >
                  <div className="text-5xl font-bold text-emerald-600 mb-4">
                    {story.stat}
                  </div>
                  <p className="text-lg font-semibold text-slate-800 mb-4">
                    {story.description}
                  </p>
                  <div className="pt-4 border-t border-slate-200">
                    <p className="font-semibold text-slate-700">
                      {story.project}
                    </p>
                    <p className="text-sm text-slate-500">{story.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="relative py-20 px-6 lg:px-8">
          <div className="absolute inset-0">
            <img
              src="/solar-fields-landscape.jpg"
              alt="Solar fields"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-emerald-900/80"></div>
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              See How We Can Power Your Project
            </h2>
            <p className="text-lg text-slate-200 mb-8">
              Explore our applications and discover the perfect custom solution
              for your energy needs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-700 font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Schedule a Consultation <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
