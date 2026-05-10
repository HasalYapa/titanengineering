"use client";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface-container-lowest/90 dark:bg-primary-container/95 backdrop-blur-md">
        <div className="flex justify-between items-center px-gutter h-24 max-w-container-max mx-auto">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="TITAN Engineering (Pvt) Ltd. Sri Lanka Logo"
              width={400}
              height={133}
              className="h-20 w-auto object-contain scale-[1.7] origin-left"
            />
          </Link>
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              className="text-[13px] font-bold uppercase tracking-widest text-on-surface-variant dark:text-on-primary-container/70 hover:text-primary dark:hover:text-inverse-primary transition-all duration-300"
              href="#"
            >
              Projects
            </Link>
            <Link
              className="text-[13px] font-bold uppercase tracking-widest text-on-surface-variant dark:text-on-primary-container/70 hover:text-primary dark:hover:text-inverse-primary transition-all duration-300"
              href="#"
            >
              Engineering
            </Link>
            <Link
              className="text-[13px] font-bold uppercase tracking-widest text-on-surface-variant dark:text-on-primary-container/70 hover:text-primary dark:hover:text-inverse-primary transition-all duration-300"
              href="#"
            >
              Sustainability
            </Link>
            <Link
              className="text-[13px] font-bold uppercase tracking-widest text-on-surface-variant dark:text-on-primary-container/70 hover:text-primary dark:hover:text-inverse-primary transition-all duration-300"
              href="#"
            >
              Innovation
            </Link>
            <Link
              className="text-[13px] font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 hover:text-primary dark:hover:text-inverse-primary transition-all duration-300"
              href="/about"
            >
              About
            </Link>
          </div>
          {/* Trailing Action */}
          <div className="flex items-center gap-4">
            <button className="bg-primary-container text-on-primary rounded-2xl px-8 py-3 font-label-caps text-label-caps hover:opacity-90 transition-opacity scale-95 active:opacity-80">
              Request Consultation
            </button>
          </div>
        </div>
        <div className="w-full h-px bg-surface-container-lowest dark:bg-primary-container"></div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-12">
        <div className="max-w-container-max mx-auto px-gutter">
          {/* Page Header */}
          <div className="mb-8 mt-4">
            <nav aria-label="Breadcrumb" className="font-label-caps text-label-caps text-on-surface-variant mb-6">
              Home / About Us
            </nav>
            <h1 className="font-h1 text-h1 text-on-surface mb-8">
              About Us
            </h1>
          </div>
          {/* Hero Banner */}
          <div className="w-full h-[300px] rounded-xl overflow-hidden mb-8 relative bg-surface-container-high">
            <img 
              className="w-full h-full object-cover" 
              alt="A wide panoramic shot of a modern, monumental architectural structure composed of gleaming steel and expansive glass panels." 
              src="/wdreblow0-industry-798642.jpg"
            />
          </div>
          {/* Blank Pill */}
          <div className="w-full h-16 bg-surface-container-lowest rounded-full shadow-sm border border-surface-variant mb-12 flex items-center justify-center">
            {/* Empty as requested, acting as a structural divider */}
          </div>
          {/* Exploration Grid */}
          <section>
            <h2 className="font-h3 text-h3 text-on-surface mb-12">
              Explore this section
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "TITAN in Brief",
                "Key Data",
                "Vision & Mission",
                "Core Values",
                "Board of Directors",
                "Key Policies",
                "Goals & Targets",
                "Company History & Timeline",
                "Awards & Achievements",
              ].map((title, index) => (
                <Link key={index} className="group block bg-surface-container-lowest rounded-xl p-6 border border-surface-variant hover:shadow-md transition-all duration-300 h-full flex flex-col justify-center min-h-[100px]" href="#">
                  <div className="flex justify-between items-center w-full">
                    <span className="font-body-lg text-body-lg text-on-surface group-hover:text-primary transition-colors font-semibold">{title}</span>
                    <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">arrow_forward</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#0B132B] text-white">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-gutter py-8 max-w-container-max mx-auto text-[14px]">
          {/* Left Side */}
          <div className="flex flex-col mb-4 md:mb-0">
            <span className="font-bold">TITAN Engineering (Pvt) Ltd.</span>
            <span className="text-white/80 mt-1">200, Nawala Road, Narahenpita, Colombo 05, Sri Lanka</span>
          </div>
          {/* Right Side Links */}
          <div className="flex flex-wrap justify-center md:justify-end items-center gap-6">
            <Link href="#" className="hover:text-white/70 transition-colors">
              Contact Us
            </Link>
            <Link href="#" className="hover:text-white/70 transition-colors">
              News & Media
            </Link>
            <Link href="#" className="hover:text-white/70 transition-colors">
              Projects
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
