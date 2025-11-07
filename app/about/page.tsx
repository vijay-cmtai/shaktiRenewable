"use client";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Award, Users, Globe, Zap, Target, Eye } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const timelineEvents = [
    {
      year: "2015",
      title: "The Genesis",
      desc: "Shakti Renewable Energy was founded with a bold vision: to revolutionize the energy sector with clean, sustainable, and accessible power solutions for everyone.",
    },
    {
      year: "2018",
      title: "Breakthrough Innovation",
      desc: "After years of intensive research, our team achieved a major milestone by developing a proprietary magnetic energy conversion technology, setting a new standard for efficiency.",
    },
    {
      year: "2021",
      title: "Scaling New Heights",
      desc: "We expanded our operations significantly, deploying our first large-scale commercial installations and proving the viability of our technology in real-world applications.",
    },
    {
      year: "2024",
      title: "Global Footprint",
      desc: "Our solutions are now empowering industries and communities across multiple continents, marking our transition from a promising startup to a global leader in green energy.",
    },
  ];

  const coreValues = [
    {
      icon: <Zap className="h-8 w-8 text-emerald-600" />,
      title: "Innovation",
      desc: "We relentlessly pursue technological advancements to pioneer the future of energy.",
    },
    {
      icon: <Globe className="h-8 w-8 text-emerald-600" />,
      title: "Sustainability",
      desc: "Our commitment to the planet is at the core of every decision we make.",
    },
    {
      icon: <Users className="h-8 w-8 text-emerald-600" />,
      title: "Collaboration",
      desc: "We build lasting partnerships to accelerate the global transition to clean energy.",
    },
    {
      icon: <Award className="h-8 w-8 text-emerald-600" />,
      title: "Excellence",
      desc: "We are dedicated to delivering superior quality and unmatched performance in our products.",
    },
  ];

  const teamMembers = [
    {
      name: "Dr. Rajesh Kumar",
      role: "CEO & Founder",
      expertise: "Visionary in Energy Systems",
      image: "/placeholder-user.jpg", // Replace with actual image paths
    },
    {
      name: "Priya Sharma",
      role: "Chief Technology Officer",
      expertise: "Expert in Magnetic Technology",
      image: "/placeholder-user.jpg", // Replace with actual image paths
    },
    {
      name: "Arun Patel",
      role: "Director of Operations",
      expertise: "Master of Project Management",
      image: "/placeholder-user.jpg", // Replace with actual image paths
    },
  ];

  return (
    <>
      <Navigation />
      <main className="pt-16 bg-white">
        {/* HERO SECTION */}
        <section className="bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="font-semibold text-emerald-600 mb-2">
                  Our Mission
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 text-balance">
                  Our Journey to a Greener Future
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed">
                  At Shakti Renewable Energy, we believe technology and
                  environment can coexist in perfect harmony. We are driven by a
                  singular mission: to engineer a sustainable world powered by
                  clean, innovative energy.
                </p>
              </div>
              <div className="h-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/renewable-energy-engineers-and-turbines.jpg"
                  alt="Shakti team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* OUR STORY (TIMELINE) */}
        <section className="py-24 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Our Story of Growth
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                From a simple idea to a global movement, our journey is one of
                relentless innovation and commitment.
              </p>
            </div>
            <div className="relative">
              {/* The vertical line */}
              <div className="absolute left-1/2 top-0 h-full w-0.5 bg-slate-200 -translate-x-1/2"></div>

              <div className="space-y-12">
                {timelineEvents.map((item, idx) => (
                  <div
                    key={idx}
                    className={`relative flex items-center ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}
                  >
                    {/* The content card */}
                    <div className={`w-1/2 ${idx % 2 === 0 ? "pr-8" : "pl-8"}`}>
                      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg">
                        <p className="text-sm font-semibold text-emerald-600 mb-1">
                          {item.year}
                        </p>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                    {/* The dot on the timeline */}
                    <div className="absolute left-1/2 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white -translate-x-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VISION & MISSION */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 flex items-center justify-center h-16 w-16 rounded-xl bg-emerald-100">
                  <Eye className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">
                    Our Vision
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    A world where clean, renewable energy powers every sector of
                    society, eliminating carbon emissions and creating a truly
                    sustainable future for generations to come.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 flex items-center justify-center h-16 w-16 rounded-xl bg-emerald-100">
                  <Target className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">
                    Our Mission
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    To design, develop, and deploy advanced renewable solutions
                    that are not only environmentally friendly but also
                    economically viable and technologically superior.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Our Core Values
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                The principles that guide our every action.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {coreValues.map((value) => (
                <div
                  key={value.title}
                  className="p-8 text-center bg-slate-50/70 rounded-2xl border border-transparent hover:border-emerald-200 hover:-translate-y-2 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100"
                >
                  <div className="flex justify-center mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-slate-600">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR TEAM */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Meet Our Leaders
              </h2>
              <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
                We are a collective of passionate engineers, scientists, and
                visionaries dedicated to making a difference.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="text-center bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="font-semibold text-emerald-600">
                    {member.role}
                  </p>
                  <p className="text-slate-500 text-sm mt-2">
                    {member.expertise}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 px-6 lg:px-8">
          <div className="absolute inset-0">
            <img
              src="/solar-fields-landscape.jpg"
              alt="Solar fields"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-emerald-900/80"></div>
          </div>
          <div className="relative max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-4">
              Join Our Mission for a Cleaner Planet
            </h2>
            <p className="text-lg text-emerald-100/90 mb-8 max-w-2xl mx-auto">
              Whether you're an investor, a potential partner, or a future team
              member, we want to hear from you. Let's build a sustainable world
              together.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-emerald-700 font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Get Involved
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
