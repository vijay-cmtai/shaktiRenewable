"use client";

import type React from "react";
import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000); // Hide message after 5 seconds
  };

  const faqs = [
    {
      q: "What is the typical installation timeline for a project?",
      a: "Installation timelines vary based on the project's scope and complexity. On average, a project takes between 2 to 6 months from initial consultation to full deployment and operation.",
    },
    {
      q: "Do you offer ongoing maintenance and support after installation?",
      a: "Yes, we provide comprehensive 24/7 monitoring, scheduled maintenance, and on-call technical support packages to ensure your system operates at peak efficiency for its entire lifespan.",
    },
    {
      q: "Can your systems be integrated with our existing power infrastructure?",
      a: "Absolutely. Our solutions are designed to be flexible and can be seamlessly integrated with existing grid infrastructure or operate independently in off-grid setups. We customize the integration for your specific needs.",
    },
    {
      q: "What financing and partnership options are available?",
      a: "We offer a variety of flexible financing, leasing, and Power Purchase Agreement (PPA) options. We are also open to strategic partnerships to help make clean energy accessible and affordable.",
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
              src="/hyderabad-city-map-with-energy-locations.jpg"
              alt="Map with energy locations"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 to-slate-900/90"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-balance">
              Let's Create a Sustainable Connection
            </h1>
            <p className="text-xl text-slate-200/90 leading-relaxed max-w-3xl mx-auto">
              We're here to collaborate, innovate, and empower your clean energy
              vision. Reach out to our team to get started.
            </p>
          </div>
        </section>

        {/* CONTACT FORM & INFO SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left Side: Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl font-bold text-slate-900 mb-4">
                    Get in Touch
                  </h2>
                  <p className="text-lg text-slate-600">
                    Have a question or a project in mind? Use the form or
                    contact us directly through one of the channels below.
                  </p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-100">
                      <MapPin className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        Our Location
                      </h3>
                      <p className="text-slate-600">
                        Hyderabad, India (Head Office)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-100">
                      <Mail className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        Email Us
                      </h3>
                      <p className="text-slate-600 hover:text-emerald-700 transition-colors">
                        info@shaktienergy.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-100">
                      <Phone className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        Call Us
                      </h3>
                      <p className="text-slate-600">+91 (Coming Soon)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Contact Form */}
              <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-lg border border-slate-200">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <h3 className="text-2xl font-bold text-emerald-600 mb-4">
                      Thank You!
                    </h3>
                    <p className="text-slate-600">
                      Your message has been sent. We'll get back to you within
                      24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">
                      Send us a Message
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-slate-700 mb-1"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-700 mb-1"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-slate-700 mb-1"
                        >
                          Phone{" "}
                          <span className="text-slate-400">(Optional)</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-sm font-medium text-slate-700 mb-1"
                        >
                          Company{" "}
                          <span className="text-slate-400">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-700 mb-1"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full font-bold shadow-lg shadow-emerald-500/20 hover:shadow-xl transition-all transform hover:scale-105"
                    >
                      Send Inquiry <Send size={20} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-24 px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="divide-y divide-slate-200">
              {faqs.map((faq, idx) => (
                <div key={idx} className="py-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{faq.a}</p>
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
