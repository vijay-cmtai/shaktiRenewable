"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  Leaf,
  Battery,
  Star,
} from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const products = [
    {
      icon: <Battery className="h-8 w-8 text-emerald-600" />,
      title: "Magnetic Energy Storage Systems",
      subtitle: "MES-3000 Series",
      badge: "Most Popular",
      features: [
        "Advanced magnetic storage for high efficiency",
        "Capacity ranging from 3 MWh to 10 MWh",
        "Industry-leading 95%+ round-trip efficiency",
        "Designed for a lifespan of over 25 years",
        "Minimal maintenance with predictive diagnostics",
      ],
      ideal:
        "Industrial facilities, data centers, and large-scale grid support.",
      image: "https://cdn.open-pr.com/V/7/V725254007_g.jpg",
    },
    {
      icon: <Zap className="h-8 w-8 text-emerald-600" />,
      title: "Hybrid Renewable Systems",
      subtitle: "HRS-5000 Series",
      badge: "Best for Remote Areas",
      features: [
        "Seamless integration of solar and wind power",
        "Fully compatible with modern smart grids",
        "AI-powered algorithms for real-time energy optimization",
        "Modular design allows for easy expansion",
        "Robust construction for harsh environments",
      ],
      ideal:
        "Off-grid communities, agricultural operations, and remote telecom towers.",
      image:
        "https://image.made-in-china.com/202f0j00AqKgENetZpoI/5000-Watt-Hybrid-Grid-Hybrid-Solar-Wind-Solar-Power-System-5kw.webp",
    },
    {
      icon: <Leaf className="h-8 w-8 text-emerald-600" />,
      title: "Smart Energy Management",
      subtitle: "SEM-Pro Platform",
      badge: "AI-Powered",
      features: [
        "Centralized cloud-based energy management",
        "24/7 remote monitoring from any device",
        "Predictive maintenance alerts to prevent downtime",
        "Comprehensive API for custom integrations",
        "Intuitive mobile and web dashboards",
      ],
      ideal:
        "Any facility looking for comprehensive control and deep insights into energy usage.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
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
              src="https://galooli.com/wp-content/uploads/2022/09/Top-4-Smart-Energy-Solutions-Cover-Image-1.png"
              alt="Clean energy solutions"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 to-slate-900/80"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-balance">
              Our Smart Energy Solutions
            </h1>
            <p className="text-xl text-slate-200/90 leading-relaxed max-w-3xl mx-auto">
              Explore our range of powerful, efficient, and scalable products
              designed to transform the future of clean energy.
            </p>
          </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Product Showcase
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                Tailored solutions for every energy need, from industrial power
                to smart management.
              </p>
            </div>

            <div className="space-y-20">
              {products.map((product, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                >
                  <div
                    className={`h-96 rounded-2xl overflow-hidden shadow-2xl ${idx % 2 !== 0 ? "lg:order-last" : ""}`}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-xl bg-emerald-100">
                        {product.icon}
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-slate-900">
                          {product.title}
                        </h3>
                        <p className="text-emerald-700 font-semibold">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
                        <Star size={16} />
                        {product.badge}
                      </span>
                    </div>

                    <ul className="space-y-3 pt-4">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle
                            size={20}
                            className="text-emerald-500 flex-shrink-0 mt-1"
                          />
                          <span className="text-slate-600">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4">
                      <p className="font-semibold text-slate-800">Ideal For:</p>
                      <p className="text-slate-600">{product.ideal}</p>
                    </div>

                    <div className="pt-2">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-bold shadow-lg shadow-emerald-500/20 hover:shadow-xl transition-all transform hover:scale-105"
                      >
                        Request a Quote <ArrowRight size={20} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOM SOLUTION CTA */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-slate-900">
              Need a Custom Solution?
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Our expert engineers can design bespoke energy solutions tailored
              to your specific requirements, from unique capacity needs to
              complex integrations.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border border-slate-300 text-slate-800 rounded-full font-bold hover:bg-slate-100 transition-colors transform hover:scale-105"
            >
              Consult Our Experts <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* FINAL CTA BANNER */}
        <section className="relative py-20 px-6 lg:px-8 bg-slate-900">
          <div className="absolute inset-0 opacity-10">
            <img
              src="/smart-city-energy.jpg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Power Your Future?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Let our team help you find the perfect renewable energy solution
              for your business or community.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-emerald-700 font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Get a Free Quote <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
