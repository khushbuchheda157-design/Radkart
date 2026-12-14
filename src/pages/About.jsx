import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Target,
  Eye,
  ShieldCheck,
  Headphones,
  Settings,
  Handshake,
  CheckCircle2,
} from 'lucide-react';
import aboutRadiologistImg from '../assets/about-radiologist.jpg';
import { whyChooseItems } from '../data/productsData';
import CTASection from '../components/CTASection';

const whyIcons = {
  quality: ShieldCheck,
  support: Headphones,
  installation: Settings,
  partnership: Handshake,
};

const stats = [
  { value: '500+', label: 'Imaging Installations' },
  { value: '99.2%', label: 'Average System Uptime' },
  { value: '24/7', label: 'Biomedical Engineering Support' },
  { value: '15+ Yrs', label: 'Diagnostic Domain Expertise' },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Site Assessment & Planning',
    detail: 'Room layout, power load, radiation/RF shielding blueprints, and regulatory guidance.',
  },
  {
    step: '02',
    title: 'Turnkey Installation',
    detail: 'Precision rigging, magnet ramping or gantry calibration, and acceptance testing.',
  },
  {
    step: '03',
    title: 'Clinical Application Training',
    detail: 'Hands-on protocol optimization for radiologists and technologists.',
  },
  {
    step: '04',
    title: 'Preventive AMC & Care',
    detail: 'Scheduled preventive maintenance, remote diagnostics, and genuine spare parts.',
  },
];

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#F2F9F5] to-white border-b border-[#E3EFE7] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#53695D] mb-4">
            <Link to="/" className="hover:text-[#0B6E31] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#0B6E31] font-semibold">About Us</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#074D23] tracking-tight">
              About RADKART Medical Imaging
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#455B4F] leading-relaxed">
              Imaging Technology. Trusted Solutions. We partner with hospitals, trauma
              centers, and diagnostic clinics to deliver dependable radiology ecosystems.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-3xl bg-[#D8EFE1]"
            />
            <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-[0_20px_45px_rgba(7,77,35,0.12)]">
              <img
                src={aboutRadiologistImg}
                alt="RADKART diagnostic workstation with radiologist"
                className="w-full h-[300px] sm:h-[370px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-[#EBF6EF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#0B6E31]">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224] tracking-tight">
              Bridging Precision Technology with Everyday Clinical Care
            </h2>
            <p className="text-sm sm:text-base text-[#445A4D] leading-relaxed">
              RADKART Medical Imaging is committed to bringing advanced imaging technology
              to healthcare institutions across India and emerging markets. From flagship
              3.0T MRI suites and multi-slice CT scanners to digital radiography and 4D
              ultrasound platforms, every system is backed by rigorous quality validation.
            </p>
            <p className="text-sm sm:text-base text-[#445A4D] leading-relaxed">
              We understand that equipment downtime directly impacts patient care. That is
              why our biomedical engineers work alongside your clinical team from pre-site
              planning through years of continuous operation.
            </p>

            <ul className="space-y-2.5 pt-2">
              {[
                'End-to-end turnkey radiology suite setup & shielding advisory',
                'AERB, ISO 13485 & DICOM 3.0 compliant equipment portfolio',
                'Fast-response regional engineering hubs & spare-parts inventory',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[#1E3327] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#0B6E31] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="bg-[#074D23] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-[#BCE4CB] font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-[#F5FBF7] border border-[#DCECE2] p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0B6E31] text-white flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#085224]">Our Mission</h3>
            <p className="text-sm sm:text-base text-[#445A4D] leading-relaxed">
              To make high-clarity, low-dose diagnostic imaging accessible and sustainable
              for every hospital and clinic through reliable equipment, transparent pricing,
              and responsive engineering support.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F5FBF7] border border-[#DCECE2] p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0B6E31] text-white flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#085224]">Our Vision</h3>
            <p className="text-sm sm:text-base text-[#445A4D] leading-relaxed">
              To be the most trusted medical imaging partner for healthcare providers,
              recognized for empowering early diagnosis, clinical confidence, and better
              patient outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Turnkey Delivery Process */}
      <section className="bg-[#F6FBF8] border-y border-[#E3EFE7] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224] tracking-tight">
              From Blueprint to First Scan
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4A6154]">
              A structured four-stage delivery approach built for zero surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-[#DCECE2] p-6 shadow-xs space-y-3"
              >
                <span className="inline-block text-xs font-extrabold tracking-widest text-[#0B6E31] bg-[#EBF6EF] px-3 py-1 rounded-full">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-[#14291E]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#53695D] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose RADKART */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224] tracking-tight">
            Why Healthcare Leaders Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseItems.map((item) => {
            const Icon = whyIcons[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E3EFE7] bg-white p-6 text-center shadow-xs"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#EBF6EF] text-[#0B6E31] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#14291E]">{item.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#53695D] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B6E31]/40 bg-[#EBF6EF] px-6 py-2.5 text-sm font-semibold text-[#085224] hover:bg-[#0B6E31] hover:text-white transition-colors"
          >
            Browse Our Imaging Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
