// CCTV Services - Single-page React component
// Usage:
// - Put this file in a React app (e.g. create-react-app) as src/App.jsx or in Next.js as pages/index.jsx.
// - This uses Tailwind CSS for styling. Make sure Tailwind is configured in your project.
// - Customize texts, images (replace placeholders), and contact details.

import React from "react";

export default function CCTVWebsite() {
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    // Simple mailto fallback for demo — replace with real backend or form service
    const subject = encodeURIComponent(`CCTV enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
    window.location.href = `mailto:info@yoursite.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-gray-900 flex items-center justify-center text-white font-bold">CCTV</div>
            <div>
              <h1 className="text-xl font-semibold">SecureSight CCTV</h1>
              <p className="text-sm text-gray-500">24/7 Surveillance • Installation • Maintenance</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
          <a href="#contact" className="hidden md:inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">Get a Quote</a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Protect your home and business with reliable CCTV solutions</h2>
            <p className="mt-4 text-gray-600">Installation, remote monitoring, cloud recording, and maintenance — tailored CCTV packages for every budget.</p>
            <div className="mt-6 flex gap-3">
              <a href="#contact" className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow">Request a Quote</a>
              <a href="#services" className="border border-gray-300 px-5 py-3 rounded-lg">Our Services</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="font-semibold">Free Site Survey</div>
                <div className="text-gray-500">We evaluate your property and recommend the best setup.</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="font-semibold">24/7 Support</div>
                <div className="text-gray-500">Quick response and remote assistance when you need it.</div>
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-100 to-white border border-gray-200">
              <img alt="CCTV sample" src="https://images.unsplash.com/photo-1581092160623-7bf7f3df0f3a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" className="w-full h-64 object-cover" />
              <div className="p-4">
                <div className="font-semibold">Featured: Full HD Night Vision</div>
                <p className="text-gray-500 text-sm mt-1">High quality footage, motion detection, and cloud backup options.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Our Services</h3>
            <p className="text-gray-600 mt-2">Complete CCTV & security packages for homes and businesses.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-gray-50 rounded-xl border">
                <h4 className="font-semibold">Installation</h4>
                <p className="text-sm text-gray-500 mt-2">Camera placement, wiring, and system setup.</p>
                <ul className="mt-3 text-xs text-gray-600 space-y-1">
                  <li>Indoor & outdoor cameras</li>
                  <li>Wired & wireless setups</li>
                  <li>Professional calibration</li>
                </ul>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl border">
                <h4 className="font-semibold">Remote Monitoring</h4>
                <p className="text-sm text-gray-500 mt-2">Access live feed on phone and desktop.</p>
                <ul className="mt-3 text-xs text-gray-600 space-y-1">
                  <li>Mobile app setup</li>
                  <li>Cloud recording</li>
                  <li>Motion alerts</li>
                </ul>
              </div>

              <div className="p-6 bg-gray-50 rounded-xl border">
                <h4 className="font-semibold">Maintenance & Support</h4>
                <p className="text-sm text-gray-500 mt-2">Service contracts and emergency repairs.</p>
                <ul className="mt-3 text-xs text-gray-600 space-y-1">
                  <li>Monthly health checks</li>
                  <li>Firmware updates</li>
                  <li>On-site repairs</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold">About SecureSight</h3>
              <p className="text-gray-600 mt-3">We are a local CCTV company with over 8 years of experience delivering secure, reliable camera installations and monitoring solutions for homes and businesses.</p>
              <ul className="mt-4 text-sm text-gray-700 space-y-2">
                <li>✅ Licensed and insured technicians</li>
                <li>✅ Transparent pricing with no hidden fees</li>
                <li>✅ Quick installation and training</li>
              </ul>
            </div>
            <div>
              <div className="bg-gray-100 p-6 rounded-xl border shadow-sm">
                <div className="font-semibold">Why choose us?</div>
                <ol className="mt-3 text-sm text-gray-700 list-decimal list-inside space-y-2">
                  <li>Customized systems for your property</li>
                  <li>Friendly local support</li>
                  <li>Strong warranties on equipment</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-gradient-to-b from-white to-gray-50 py-12">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <p className="text-gray-600 mt-2">Tell us about your property and we'll suggest the best CCTV plan.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="text-sm">Name</label>
                  <input name="name" required className="w-full mt-1 p-3 rounded-lg border" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm">Email</label>
                  <input name="email" type="email" required className="w-full mt-1 p-3 rounded-lg border" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="text-sm">Message</label>
                  <textarea name="message" rows={4} required className="w-full mt-1 p-3 rounded-lg border" placeholder="Tell us about the property, number of cameras, etc."></textarea>
                </div>
                <div>
                  <button type="submit" className="bg-blue-600 text-white px-5 py-3 rounded-lg">Send Message</button>
                </div>
              </form>

              <div className="p-6 bg-white rounded-xl border shadow-sm">
                <div className="font-semibold">Contact Details</div>
                <div className="mt-3 text-sm text-gray-700 space-y-2">
                  <div>Phone: <a href="tel:+911234567890" className="text-blue-600">+91 12345 67890</a></div>
                  <div>Email: <a href="mailto:info@yoursite.com" className="text-blue-600">info@yoursite.com</a></div>
                  <div>Service area: Local / Citywide</div>
                </div>

                <div className="mt-6">
                  <div className="text-xs text-gray-500">Working hours</div>
                  <div className="text-sm">Mon - Sat • 9:00 AM - 7:00 PM</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="border-t mt-12 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">© {new Date().getFullYear()} SecureSight CCTV — All rights reserved.</div>
            <div className="text-sm text-gray-600">Designed for fast installs and clear pricing.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
