import { useState } from "react";
import { Mail, Phone, MapPin, FileText, Users, Briefcase } from "lucide-react";

export default function Index() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    title: "",
    email: "",
    phone: "",
    region: "",
    industry: "",
    contactDept: "",
    comments: "",
    newsletter: "No",
  });

  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("loading");
    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        title: "",
        email: "",
        phone: "",
        region: "",
        industry: "",
        contactDept: "",
        comments: "",
        newsletter: "No",
      });
      setTimeout(() => setSubmitStatus("idle"), 3000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Logo and top nav */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-0 mb-6">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 no-underline hover:opacity-80 transition-opacity">
              <img
                src="https://www.americhem.com/wp-content/uploads/2025/07/logo-header.webp"
                alt="Americhem"
                className="h-12 w-auto"
              />
            </a>
            <button className="btn-primary">Talk to an Expert</button>
          </div>

          {/* Page title */}
          <h1 className="text-3xl font-light" style={{ color: "#00355f" }}>
            Contact Us
          </h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-white py-16 md:py-24" style={{ backgroundColor: "#00355f" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-light mb-6 text-white">Get in Touch With Our Team</h2>
          <p className="text-lg leading-relaxed max-w-2xl text-blue-50">
            Have questions? Need a solution? Our expert team is ready to help you find exactly what you're looking
            for and support your success.
          </p>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="section-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-2xl md:text-3xl font-light mb-4" style={{ color: "#00355f" }}>
                Looking for a specific answer?
              </h3>
            </div>
            <div>
              <p className="leading-relaxed" style={{ color: "#58595b" }}>
                Can't find what you need? Fill out the contact form below and we'll point you in the right direction
                or connect you with the right person.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Briefcase,
                title: "Commercial Inquiry",
                description: "For current and potential customers with questions about products or solutions",
              },
              {
                icon: FileText,
                title: "Regulatory Documentation",
                description: "For individuals requesting TDS, SDS, ISO or regulatory documentation",
              },
              {
                icon: Users,
                title: "Become a Supplier",
                description: "For companies looking to become a partner and supplier",
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <a
                  key={idx}
                  href="#form"
                  className="group block p-8 bg-white rounded-lg border-2 border-gray-200 transition-all duration-300 no-underline hover:border-2"
                  style={{ borderColor: "rgba(232, 232, 232, 0.6)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#4f7d59";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(232, 232, 232, 0.6)";
                  }}
                >
                  <div className="mb-6">
                    <div
                      className="inline-flex p-4 rounded-lg transition-colors"
                      style={{ backgroundColor: "#4f7d59" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.backgroundColor = "#3e6447";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.backgroundColor = "#4f7d59";
                      }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h4 className="font-semibold mb-3" style={{ color: "#00355f" }}>
                    {card.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{card.description}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="form" className="bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                      First Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
                      style={{ "--tw-ring-color": "#4f7d59" } as React.CSSProperties}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4f7d59";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#d1d5db";
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                      Last Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4f7d59";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#d1d5db";
                      }}
                    />
                  </div>
                </div>

                {/* Company and Title */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4f7d59";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#d1d5db";
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="title" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                      Title
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4f7d59";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#d1d5db";
                      }}
                    />
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4f7d59";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#d1d5db";
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors"
                      onFocus={(e) => {
                        e.target.style.borderColor = "#4f7d59";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#d1d5db";
                      }}
                    />
                  </div>
                </div>

                {/* Region */}
                <div>
                  <label htmlFor="region" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                    Region <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="region"
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors bg-white"
                    onFocus={(e) => {
                      e.target.style.borderColor = "#4f7d59";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
                    }}
                  >
                    <option value="">Select a region</option>
                    <option value="North America">North America</option>
                    <option value="Asia">Asia</option>
                    <option value="India">India</option>
                    <option value="Europe">Europe (Middle East & Africa)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Industry */}
                <div>
                  <label htmlFor="industry" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                    Industry <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors bg-white"
                    onFocus={(e) => {
                      e.target.style.borderColor = "#4f7d59";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
                    }}
                  >
                    <option value="">Select an industry</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Building">Building & Construction</option>
                    <option value="Fibers">Fibers</option>
                    <option value="Aerospace">Aerospace & Defense</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Packaging">Packaging</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Contact Department */}
                <div>
                  <label htmlFor="contactDept" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                    Send Contact Form To
                  </label>
                  <select
                    id="contactDept"
                    name="contactDept"
                    value={formData.contactDept}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors bg-white"
                    onFocus={(e) => {
                      e.target.style.borderColor = "#4f7d59";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
                    }}
                  >
                    <option value="">Make a Selection</option>
                    <option value="Accounting">Accounting</option>
                    <option value="Legal">Legal</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Technical">Technical</option>
                  </select>
                </div>

                {/* Comments */}
                <div>
                  <label htmlFor="comments" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                    Comments
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    value={formData.comments}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors resize-none"
                    onFocus={(e) => {
                      e.target.style.borderColor = "#4f7d59";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
                    }}
                  />
                </div>

                {/* Newsletter */}
                <div>
                  <label htmlFor="newsletter" className="block font-bold mb-2" style={{ color: "#00355f" }}>
                    Subscribe to Our Newsletter
                  </label>
                  <select
                    id="newsletter"
                    name="newsletter"
                    value={formData.newsletter}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none transition-colors bg-white"
                    onFocus={(e) => {
                      e.target.style.borderColor = "#4f7d59";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "#d1d5db";
                    }}
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitStatus === "loading"}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitStatus === "loading" ? "Submitting..." : "Submit Your Information"}
                  </button>
                  {submitStatus === "success" && (
                    <p className="mt-4 font-semibold" style={{ color: "#4f7d59" }}>
                      Thank you! We'll be in touch soon.
                    </p>
                  )}
                  {submitStatus === "error" && (
                    <p className="mt-4 text-red-600 font-semibold">Something went wrong. Please try again.</p>
                  )}
                </div>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Locations */}
              <div className="mb-12">
                <h4 className="text-lg font-semibold mb-6" style={{ color: "#00355f" }}>
                  Locations
                </h4>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-2" style={{ color: "#000" }}>
                      Headquarters
                    </p>
                    <div className="flex gap-3 text-sm mb-4" style={{ color: "#58595b" }}>
                      <MapPin className="w-5 h-5 flex-shrink-0" style={{ color: "#4f7d59" }} />
                      <div>
                        <p>2000 Contact Way</p>
                        <p>City, ST 12345 USA</p>
                      </div>
                    </div>
                    <div className="flex gap-3 text-sm mb-6" style={{ color: "#58595b" }}>
                      <Phone className="w-5 h-5 flex-shrink-0" style={{ color: "#4f7d59" }} />
                      <a
                        href="tel:+1234567890"
                        className="font-bold"
                        style={{ color: "#4f7d59" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "#3e6447";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = "#4f7d59";
                        }}
                      >
                        +1.234.567.8900
                      </a>
                    </div>
                    <a href="#" className="cta-link text-sm">
                      See all locations
                    </a>
                  </div>
                </div>
              </div>

              {/* Technical Resources */}
              <div className="mb-12">
                <h4 className="text-lg font-semibold mb-6" style={{ color: "#00355f" }}>
                  Resources
                </h4>
                <p className="text-sm mb-6" style={{ color: "#58595b" }}>
                  Access our documentation and technical resources to find the information you need.
                </p>
                <div className="space-y-4">
                  <a href="#" className="cta-link text-sm">
                    Browse our resources
                  </a>
                  <br />
                  <a href="#" className="cta-link text-sm">
                    Compare options
                  </a>
                </div>
              </div>

              {/* Additional Help */}
              <div>
                <h4 className="text-lg font-semibold mb-6" style={{ color: "#00355f" }}>
                  More Help
                </h4>
                <div className="space-y-4">
                  <a href="#" className="cta-link text-sm">
                    View opportunities
                  </a>
                  <br />
                  <a href="#" className="cta-link text-sm">
                    View our policies
                  </a>
                  <br />
                  <a href="#" className="cta-link text-sm">
                    View certifications
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12" style={{ backgroundColor: "#f7f7f7" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="mb-6" style={{ color: "#58595b" }}>
            Ready to get started?
          </p>
          <button className="btn-primary">Contact Our Team Today</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <a href="/" className="flex items-center gap-0 mb-4 no-underline hover:opacity-80 transition-opacity inline-block">
                <img
                  src="https://www.americhem.com/wp-content/uploads/2025/07/logo-header.webp"
                  alt="Americhem"
                  className="h-16 w-auto"
                />
              </a>
              <p className="text-sm" style={{ color: "#58595b" }}>
                A leader in compound and masterbatch manufacturing.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4" style={{ color: "#00355f" }}>
                Quick Links
              </h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Products
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold mb-4" style={{ color: "#00355f" }}>
                Support
              </h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Technical Support
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Certifications
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold mb-4" style={{ color: "#00355f" }}>
                Legal
              </h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm" style={{ color: "#4f7d59" }}>
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 pt-8 text-center">
            <p className="text-sm" style={{ color: "#58595b" }}>
              © 2024 Americhem Inc. All rights reserved. | Committed to excellence in specialty compounds and
              masterbatches.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
