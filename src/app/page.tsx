"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const heroSlides = [
  {
    category: "HIGHWAY INFRASTRUCTURE",
    title: "Building road networks that drive national progress",
    description: "Our advanced expressway systems are designed to enhance connectivity, reduce transit times, and support sustainable economic growth across regions.",
    image: "/hpgruesen-construction-site-1892917.jpg",
  },
  {
    category: "HOUSE CONSTRUCTION",
    title: "Building homes with modern architectural designs",
    description: "We craft residential spaces that blend aesthetic beauty with robust structural integrity, ensuring lasting comfort for families.",
    image: "/bw_n_mt-city-4875048.jpg",
  },
  {
    category: "BUILDING CONSTRUCTION",
    title: "Constructing commercial and high-rise landmarks",
    description: "Our commercial projects redefine city skylines, combining innovative engineering with sustainable building practices.",
    image: "/ignartonosbg-construction-6811733.jpg",
  },
  {
    category: "SURVEYING",
    title: "Precision surveying for accurate project planning",
    description: "Utilizing state-of-the-art technology to provide accurate land and structural surveys, laying the groundwork for successful projects.",
    image: "/heamnamanzur-workers-10164266.jpg",
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000); // Auto-play every 5 seconds
    return () => clearInterval(slideInterval);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;
    const swipeThreshold = 50;

    if (distance > swipeThreshold) {
      nextSlide();
    } else if (distance < -swipeThreshold) {
      prevSlide();
    }
    setTouchStart(null);
  };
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
              className="h-16 md:h-20 w-auto object-contain scale-150 md:scale-[1.7] origin-left"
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
              className="text-[13px] font-bold uppercase tracking-widest text-on-surface-variant dark:text-on-primary-container/70 hover:text-primary dark:hover:text-inverse-primary transition-all duration-300"
              href="/about"
            >
              About
            </Link>
          </div>
          {/* Trailing Action & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button className="hidden lg:block bg-primary-container text-on-primary rounded-2xl px-8 py-3 font-label-caps text-label-caps hover:opacity-90 transition-opacity scale-95 active:opacity-80">
              Request Consultation
            </button>
            <button 
              className="md:hidden text-primary dark:text-inverse-primary p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
        <div className="w-full h-px bg-surface-container-lowest dark:bg-primary-container"></div>
        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-24 left-0 w-full bg-surface-container-lowest/95 dark:bg-primary-container/95 backdrop-blur-md border-b border-surface-variant flex flex-col items-center py-8 gap-6 md:hidden shadow-lg z-40">
            <Link href="#" className="font-bold uppercase tracking-widest text-on-surface-variant" onClick={() => setIsMobileMenuOpen(false)}>Projects</Link>
            <Link href="#" className="font-bold uppercase tracking-widest text-on-surface-variant" onClick={() => setIsMobileMenuOpen(false)}>Engineering</Link>
            <Link href="#" className="font-bold uppercase tracking-widest text-on-surface-variant" onClick={() => setIsMobileMenuOpen(false)}>Sustainability</Link>
            <Link href="#" className="font-bold uppercase tracking-widest text-on-surface-variant" onClick={() => setIsMobileMenuOpen(false)}>Innovation</Link>
            <Link href="/about" className="font-bold uppercase tracking-widest text-primary" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            <button className="mt-4 bg-primary-container text-on-primary rounded-2xl px-8 py-3 font-label-caps text-label-caps">
              Request Consultation
            </button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-24 md:pt-32 pb-12">
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-4 md:px-gutter mb-section-padding">
          <div
            className="relative w-full h-[450px] md:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden bg-surface-container transition-all duration-500 ease-in-out"
            style={{
              backgroundImage: `url('${heroSlides[currentSlide].image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-card-padding flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-0">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-2 md:mb-4">
                  <span className="font-label-caps text-[10px] md:text-label-caps text-on-primary">
                    {heroSlides[currentSlide].category}
                  </span>
                  <span
                    className="material-symbols-outlined text-on-primary text-[14px] md:text-[16px]"
                  >
                    arrow_forward
                  </span>
                </div>
                <h1 className="text-3xl md:font-h1 md:text-h1 font-bold text-on-primary mb-3 md:mb-6 transition-all duration-300">
                  {heroSlides[currentSlide].title}
                </h1>
                <p className="text-sm md:font-body-lg md:text-body-lg text-on-primary/90 max-w-2xl transition-all duration-300 hidden sm:block">
                  {heroSlides[currentSlide].description}
                </p>
                {/* Carousel Dots */}
                <div className="flex gap-2 mt-8">
                  {heroSlides.map((_, index) => (
                    <div
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-1 rounded-full cursor-pointer transition-all duration-300 ${
                        currentSlide === index
                          ? "w-8 bg-on-primary"
                          : "w-2 bg-on-primary/40 hover:bg-on-primary/60"
                      }`}
                    ></div>
                  ))}
                </div>
              </div>
              {/* Navigation Buttons */}
              <div className="flex gap-2 md:gap-4 hidden sm:flex">
                <button 
                  onClick={prevSlide}
                  className="w-10 h-10 md:w-16 md:h-16 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:bg-on-primary hover:text-primary transition-colors backdrop-blur-sm"
                >
                  <span
                    className="material-symbols-outlined text-[18px] md:text-[24px]"
                  >
                    arrow_back
                  </span>
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-10 h-10 md:w-16 md:h-16 rounded-full border border-on-primary/30 flex items-center justify-center text-on-primary hover:bg-on-primary hover:text-primary transition-colors backdrop-blur-sm"
                >
                  <span
                    className="material-symbols-outlined text-[18px] md:text-[24px]"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="max-w-container-max mx-auto px-gutter mb-section-padding">
          <h2 className="font-h2 text-h2 text-on-surface mb-12">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Project 1 (Tall) */}
            <div
              className="group relative rounded-2xl overflow-hidden h-[500px] lg:col-span-1 lg:row-span-2 bg-surface-container"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8fDXswUgCiEeFxbttWjjs-P06hTp1OUnijk8GbZp7K_agkXLtHTe9CcYhhJ-ve07sPoQNAMtBuUuQNSdUv8QgyUSOby_VLZleRNIZ4r939G-4RvC5XFADA-dII_V67GGKb17XdoVwdsapAmFooAgVmxXvj1dtKbfjziELYT0OKiDRfUYby-OxvyFsNJeZy8nKB8GRccS83AlYnIiBrRAkfFxBu0SjL-mzSBrIClBCm8oGrTQ4-NpbpV3WrJIZbG97BH_OPVThgVs')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="font-label-caps text-label-caps text-on-primary/80 mb-2">
                  INFRASTRUCTURE : BRIDGES
                </p>
                <h3 className="font-h3 text-h3 text-on-primary">
                  Apex Suspension Bridge
                </h3>
              </div>
            </div>
            {/* Project 2 (Standard) */}
            <div
              className="group relative rounded-2xl overflow-hidden h-[300px] bg-surface-container"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDLNAbMcF7tVM8-Xq8cCmIpoGjQDUdpfyXaPuNSdy9OefrEl36vV43tXGM1q3w9gVFSe_uaf5E8sQcrqJzjATDpDwKLteSivtSw_77Cl-sy6YW6JDPjP0PkF8P35cdztS6Zm4zmp7H6PCfXEk5BB6OlsBtjqIaqvgCM_9atFTnNLVAYaXhxagzF_RJwufT_nyCr3QjnLu3IQ41m5x4hqPw_BJT90GcaywO4sBOuF_-TlgRamWb_EMLsPDw2UAjuV6s5QhmzFNnA-WE')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="font-label-caps text-label-caps text-on-primary/80 mb-2">
                  MARINE PROJECTS : PORTS
                </p>
                <h3 className="font-h3 text-h3 text-on-primary text-xl">
                  Nexus Deepwater Terminal
                </h3>
              </div>
            </div>
            {/* Project 3 (Standard) */}
            <div
              className="group relative rounded-2xl overflow-hidden h-[300px] bg-surface-container"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCBxDsfV4w6ab_j0kNO3q76nn0ICv2Pmh6X7g9tZLY9_x07d6GUroACQN2i78yvLhMbHTI86VFWGvrys64Va4TVF3gg_0FYPSSn5wxQikE4uZwJN3BKKqdqf0Szkb1aam69AkCNPkUkSWCjXIuV_6zbfkAPXdNIpTyJQKXIlgY8GtcKvdqNkwrOnndahOGn8Txn-xGeWLPKWmp907AKsUYAJsFeKB-uwaB77MR_eNmXS2BKvKHhVUm9hT7UNpfSq1BvQXSHC2JFa5U')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="font-label-caps text-label-caps text-on-primary/80 mb-2">
                  COMMERCIAL : HIGH-RISE
                </p>
                <h3 className="font-h3 text-h3 text-on-primary text-xl">
                  Lumina Corporate Center
                </h3>
              </div>
            </div>
            {/* Project 4 (Standard) */}
            <div
              className="group relative rounded-2xl overflow-hidden h-[300px] bg-surface-container"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBNFN51r1ZlJXrkzsrK1ywpKohEd5hh8Hjm-1Cyha4prG1wO4unxbRXv5qn_Ojz1DBmttlc1xVcoknYa5_QsCYFInYTxZ4KMe1g1XZYIb9MoIy8o21fobo_zruw4XDVVcuY1XgKDReBb31N9n7el3TRIMJB4WcIvA7sZL1u4fH1Lzf9y9a8nXTWCJcsOtIfs3KhDyF9urqHxX5V8LTNA93RdCE95HyYGzK0hYHMy-qJcBcD6GvLw0trnMbPBWA9KDAGPjNfSWcN81M')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="font-label-caps text-label-caps text-on-primary/80 mb-2">
                  URBAN DEVELOPMENT
                </p>
                <h3 className="font-h3 text-h3 text-on-primary text-xl">
                  Metro Civic Plaza
                </h3>
              </div>
            </div>
            {/* Project 5 (Standard) */}
            <div
              className="group relative rounded-2xl overflow-hidden h-[300px] bg-surface-container"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD_l8qab6uex7oDts97bhv8zEdren-fj4DEHcDVU8IQKg5bSbfWpcKKyJC4Y5XZOt5aIknUeXCDwB8nGmjL_7ZE_FN9AKdxBXiU0nxFiDTbl2zhSbefw8NTTUgEjlQ2lg0ge-wyEcU4p1lnyrnqsp1CBGQshu2sgOHMNQd-85PviCXuURQYvcFJywa-65BSXDPjdV8ZUgZwcl4mysu_6WVeD5cRtuUKNSXdObuXrbTicaWNwShj8SIolpFlYR55gMgs3_Uy9Eh9g8g')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="font-label-caps text-label-caps text-on-primary/80 mb-2">
                  SUSTAINABILITY : ENERGY
                </p>
                <h3 className="font-h3 text-h3 text-on-primary text-xl">
                  Helios Solar Array
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="max-w-container-max mx-auto px-gutter">
          <h2 className="font-h2 text-h2 text-on-surface mb-12">Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* News Card 1 */}
            <div className="bg-surface-container-low rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col h-full border border-surface-variant">
              <div
                className="h-48 bg-surface-dim"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDBn9uYgmpVwj-EOTJllb3r0N_O7guXyD8B3AI-85XpkTYTiX4x7-gTkw1zkiVKNMZaKfxVkyK2rIQX0TQg75oeQHIiLvu-zhWbbFTYkFBtylLhKvDDJcjRM9c-KcPrFeEQOVnKZ_35EtDP3-GU6C4hqYAQsIsCQJ9knXb63del0qB966ZVpYgDNRsEpk3OqFKz5S7_0CFjQqHSa566oDe7yIgPFc7AT6JWgN3-EqT1em2JXVmLCXcI6GD4oVs-aYhIAYMYQ4Wa9ms')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
              <div className="bg-surface-container-lowest p-6 flex flex-col flex-grow">
                <h4 className="font-h3 text-h3 text-on-surface mb-4 text-xl">
                  TITAN Engineering Secures $2B Transport Contract
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3 mb-6 flex-grow">
                  We are proud to announce the finalization of the MetroLink
                  expansion project, a multi-phase infrastructure initiative set
                  to redefine urban transit.
                </p>
                <div className="flex justify-between items-center mt-auto border-t border-surface-variant pt-4">
                  <span className="font-label-caps text-label-caps text-on-surface-variant">
                    PRESS RELEASE
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant text-sm">
                    Oct 12, 2024
                  </span>
                </div>
              </div>
            </div>
            {/* News Card 2 */}
            <div className="bg-surface-container-low rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col h-full border border-surface-variant">
              <div
                className="h-48 bg-surface-dim"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBlnNfO9EFWlcaEAJYPdts1BtEHaSlLs2H314xyEbge93g5Iwpwvs7J8IZW2OaaQzSS-cyQeyuoK8aqTXVh2RvmIwhTXTaPua7b2gV7ekkhU5WeqGuSZLtERxFZSsnmGRXtRUt_49FksagoaBe3QRbTkukLuCT3B1ettvIZe4xrUW3-yOlrFMId9d5nQwXkxIbaGlN9duDrXg-MP9WeuAZFDPvxbhxb5rFYYhKWxlGNf3QiRheov48LbWmf0Fa0SsC1RqYjO31vajg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
              <div className="bg-surface-container-lowest p-6 flex flex-col flex-grow">
                <h4 className="font-h3 text-h3 text-on-surface mb-4 text-xl">
                  Innovating Concrete for Longevity
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3 mb-6 flex-grow">
                  Our R&amp;D division has published findings on a new self-healing
                  concrete compound designed to extend the lifespan of marine
                  structures by 40%.
                </p>
                <div className="flex justify-between items-center mt-auto border-t border-surface-variant pt-4">
                  <span className="font-label-caps text-label-caps text-on-surface-variant">
                    ENGINEERING
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant text-sm">
                    Oct 05, 2024
                  </span>
                </div>
              </div>
            </div>
            {/* News Card 3 */}
            <div className="bg-surface-container-low rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col h-full border border-surface-variant">
              <div
                className="h-48 bg-surface-dim"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuATWl313td_cERbk7yZHjC4DClmjCeJXrzP0C62OSndQSQVjt2GL2ZbuJioHmpBVtkoLTodxyLmkQs8vPKubOuw_-puhNt7kmnjg479XWOSe4-AIcBxZ61MjfBBOUHdxuxI8S6tO7q10qO4d9omLqBP1ug6Um3ER4uYlHeLMzeX0LMLtOmNdsVArwzV2dFJm_nNi0pvXxQHS8Ggn_OkCQ2sBf4wWE-fmkOwZcPXolg4CqAaeBieyZlJZnRzb1AS66Z_zCmDoM7RFxU')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
              <div className="bg-surface-container-lowest p-6 flex flex-col flex-grow">
                <h4 className="font-h3 text-h3 text-on-surface mb-4 text-xl">
                  Q3 Financial Results Show Sustained Growth
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3 mb-6 flex-grow">
                  TITAN Engineering reports a 15% year-over-year revenue increase,
                  driven by strong performance in the civil infrastructure sector.
                </p>
                <div className="flex justify-between items-center mt-auto border-t border-surface-variant pt-4">
                  <span className="font-label-caps text-label-caps text-on-surface-variant">
                    INVESTORS
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant text-sm">
                    Sep 28, 2024
                  </span>
                </div>
              </div>
            </div>
            {/* News Card 4 */}
            <div className="bg-surface-container-low rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col h-full border border-surface-variant">
              <div className="h-48 bg-surface-dim flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-secondary/10"></div>
                <div className="w-24 h-24 bg-primary-container rounded-full opacity-10 blur-xl absolute"></div>
                <span
                  className="material-symbols-outlined text-primary-container/40 z-10"
                  style={{
                    fontSize: "64px",
                    fontVariationSettings: "'FILL' 0",
                  }}
                >
                  eco
                </span>
              </div>
              <div className="bg-surface-container-lowest p-6 flex flex-col flex-grow">
                <h4 className="font-h3 text-h3 text-on-surface mb-4 text-xl">
                  Commitment to Zero Emissions by 2040
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3 mb-6 flex-grow">
                  We are accelerating our sustainability goals, pledging to
                  achieve net-zero carbon emissions across all global operations
                  by 2040.
                </p>
                <div className="flex justify-between items-center mt-auto border-t border-surface-variant pt-4">
                  <span className="font-label-caps text-label-caps text-on-surface-variant">
                    SUSTAINABILITY
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant text-sm">
                    Sep 15, 2024
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#0B132B] text-white">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-gutter py-8 max-w-container-max mx-auto text-[14px]">
          {/* Left Side */}
          <div className="flex flex-col mb-6 md:mb-0 text-center md:text-left">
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
