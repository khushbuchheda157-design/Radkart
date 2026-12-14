import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Headphones,
  Settings,
  Handshake,
} from 'lucide-react';
import mriHeroImg from '../assets/mri-hero.jpg';
import aboutRadiologistImg from '../assets/about-radiologist.jpg';
import { productCategories, whyChooseItems } from '../data/productsData';
import CTASection from '../components/CTASection';

const whyIcons = {
  quality: ShieldCheck,
  support: Headphones,
  installation: Settings,
  partnership: Handshake,
};

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4FAF6] via-[#F9FCFA] to-white border-b border-[#E5F2EA]">
        {/* Subtle ECG Heartbeat Background Line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 120"
          fill="none"
          className="pointer-events-none absolute bottom-3 left-0 w-full h-20 opacity-[0.09] text-[#0B6E31]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 70 H260 L285 45 L305 95 L330 20 L355 105 L378 65 H640 L665 48 L682 88 L705 28 L725 95 L745 70 H1200"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 relative z-10 space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.14] text-[#074D23]">
                  Advanced Medical
                  <br />
                  Imaging Solutions
                </h1>
                <p className="text-xl sm:text-2xl lg:text-[26px] font-bold text-[#17271E] tracking-tight">
                  for a Healthier Tomorrow
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#495F52] leading-relaxed max-w-lg">
                At RADKART Medical Imaging, we provide cutting-edge imaging technology,
                reliable support and comprehensive solutions for better diagnosis and
                improved patient care.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#085426] to-[#138A42] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(11,110,49,0.28)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200"
                >
                  Explore Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#0B6E31]/40 bg-white px-7 py-3 text-sm font-semibold text-[#085224] hover:bg-[#EBF6EF] hover:border-[#0B6E31] transition-all duration-200"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-6 relative">
              {/* Soft Curved Green Backdrop */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-[36px] bg-gradient-to-tr from-[#0B6E31]/15 via-[#8BD6A7]/20 to-transparent -rotate-2"
              />
              <div className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border-4 border-white shadow-[0_24px_50px_rgba(7,77,35,0.14)] bg-[#EAF3EE]">
                <img
                  src={mriHeroImg}
                  alt="Modern wide-bore MRI scanner suite by RADKART Medical Imaging"
                  className="w-full h-[270px] sm:h-[360px] lg:h-[400px] object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F4FAF6]/70 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#0B6E31]/45" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224] tracking-tight">
              Our Products
            </h2>
            <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#0B6E31]/45" />
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#4A6154]">
            State-of-the-art medical imaging equipment for precise and reliable diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productCategories.map((product) => (
            <Link
              key={product.id}
              to={`/products?category=${product.id}`}
              className="group bg-white rounded-2xl border border-[#E2EFE7] shadow-[0_8px_24px_rgba(11,110,49,0.06)] hover:shadow-[0_14px_34px_rgba(11,110,49,0.14)] hover:border-[#9FD6B4] transition-all duration-250 overflow-hidden flex flex-col"
            >
              <div className="relative h-44 bg-[#F1F7F4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-5 flex-1 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#14291E] group-hover:text-[#0B6E31] transition-colors">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#53695D] leading-snug">
                    {product.shortDesc}
                  </p>
                </div>

                <span className="shrink-0 w-8 h-8 rounded-full bg-[#0B6E31] text-white flex items-center justify-center group-hover:bg-[#074D23] group-hover:translate-x-0.5 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About RADKART Section */}
      <section className="bg-[#F6FBF8] border-y border-[#E5F2EA] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224] tracking-tight whitespace-nowrap">
                  About RADKART
                </h2>
                <span className="h-[1.5px] flex-1 max-w-[200px] bg-gradient-to-r from-[#0B6E31]/40 to-transparent" />
              </div>

              <p className="text-sm sm:text-base text-[#3D5246] leading-relaxed">
                RADKART Medical Imaging is committed to bringing advanced imaging technology
                to healthcare institutions. With a focus on innovation, quality and service,
                we aim to empower healthcare professionals with reliable solutions for early
                and accurate diagnosis.
              </p>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#085426] to-[#138A42] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(11,110,49,0.22)] hover:brightness-105 transition-all"
                >
                  Know More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Framed Radiologist Photo */}
            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 w-28 h-28 rounded-2xl bg-[#CBE9D7]/70"
              />
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-[#DDF2E5]"
              />
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-4 border-white shadow-[0_18px_40px_rgba(7,77,35,0.12)]">
                <img
                  src={aboutRadiologistImg}
                  alt="Radiologist analyzing high-resolution brain MRI scans"
                  className="w-full h-[260px] sm:h-[320px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose RADKART Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-4">
        <div className="text-center mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1.5px] w-12 sm:w-24 bg-gradient-to-r from-transparent to-[#0B6E31]/45" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224] tracking-tight">
              Why Choose RADKART?
            </h2>
            <span className="h-[1.5px] w-12 sm:w-24 bg-gradient-to-l from-transparent to-[#0B6E31]/45" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DCECE2]">
          {whyChooseItems.map((item) => {
            const Icon = whyIcons[item.id];
            return (
              <div
                key={item.id}
                className="px-6 py-6 flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#EBF6EF] text-[#0B6E31] flex items-center justify-center mb-4 group-hover:bg-[#0B6E31] group-hover:text-white transition-colors duration-200">
                  <Icon className="w-7 h-7 stroke-[1.9]" />
                </div>
                <h3 className="text-base font-bold text-[#14291E] max-w-[180px] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#53695D] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <CTASection />
    </div>
  );
}
