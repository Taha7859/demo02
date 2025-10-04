"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* ✅ Section 1 - About Us */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-16 px-6 md:px-20 py-28">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent mb-6">
            About Us
          </h2>
          <p className="leading-relaxed text-lg">
            <strong>ShpFusion Ltd</strong> is a UK-registered creative and technology company
            dedicated to helping businesses grow through impactful design and smart web
            solutions and other services.
          </p>
          <p className="leading-relaxed text-lg">
            From branding and logos to web development and digital support, we provide
            end-to-end services that give your Idea/Business a professional edge. Whether
            you are a startup, a local shop, or a growing company, we act as your
            long-term digital partner.
          </p>
          <p className="leading-relaxed text-lg">
            Our team combines <strong>10+ years</strong> of creative design experience with a
            passion for delivering results. We don’t just create designs — we build
            solutions that help businesses stand out, connect with customers, and grow
            sustainably.
          </p>
        </div>

        {/* Right Image */}
   <div className="md:w-1/2 w-full flex justify-center px-4">
  <Image
    src="/about-us.webp" // 👈 apni image lagao
    alt="About ShopFusion"
    width={800}
    height={500}
    className="rounded-3xl shadow-2xl object-cover w-full max-w-2xl h-auto"
  />
</div>

      </section>

      {/* ✅ Section 2 - Why Choose Us + Our Vision */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between gap-16 px-6 md:px-20 py-28 bg-gray-50">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/hell.jpg" // 👈 apni image lagao
            alt="Why Choose Us"
            width={650}
            height={500}
            className="rounded-3xl shadow-2xl object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-10">
          <div>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent mb-6">
              Why Choose Us?
            </h2>
            <ul className="space-y-4 text-lg leading-relaxed">
              <li>✅ UK-registered company (trusted internationally)</li>
              <li>✅ Tailored solutions for small businesses</li>
              <li>✅ Transparent pricing and ongoing support</li>
              <li>
                ✅ Expertise in Designing, Web Development and Branding for streamers & creators
              </li>
              <li>✅ Commitment to quality, creativity, and long-term partnerships</li>
            </ul>
          </div>

          {/* ✅ Our Vision (Same Page) */}
          
        </div>
        
      </section>
      <div className="pt-10 flex items-center justify-center flex-col pb-20">
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent mb-4">
              Our Vision
            </h2>
            <p className="text-lg text-center">
              At <strong>ShpFusion</strong>, we believe your growth is our success.  
              Let’s build something remarkable together.
            </p>
          </div>
    </div>
  );
}
