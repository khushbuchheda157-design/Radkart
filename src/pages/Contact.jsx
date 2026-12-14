import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { productCategories } from '../data/productsData';

function ContactForm({ initialProduct, initialInquiryType }) {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    product: initialProduct,
    inquiryType: initialInquiryType,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-10 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#EBF6EF] text-[#0B6E31] flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#085224]">
          Thank You, {formData.name}!
        </h2>
        <p className="text-sm sm:text-base text-[#4A6154] max-w-md mx-auto">
          Your <strong>{formData.inquiryType}</strong> for{' '}
          <strong>{formData.product}</strong> has been received. Our specialist
          will reach out to <strong>{formData.email}</strong> shortly.
        </p>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData((prev) => ({ ...prev, message: '' }));
            }}
            className="rounded-full bg-[#0B6E31] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#074D23] transition-colors cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#085224]">
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-[#53695D]">
          Fill out the form below and our team will prepare a tailored response.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Dr. Aarav Sharma"
            className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15"
          />
        </div>

        <div>
          <label htmlFor="organization" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
            Hospital / Diagnostic Center *
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            required
            value={formData.organization}
            onChange={handleChange}
            placeholder="City Care Diagnostics"
            className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="name@hospital.com"
            className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiryType" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
            Inquiry Type
          </label>
          <select
            id="inquiryType"
            name="inquiryType"
            value={formData.inquiryType}
            onChange={handleChange}
            className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15"
          >
            <option>Request a Quote</option>
            <option>General Product Inquiry</option>
            <option>Service & AMC Support</option>
            <option>Turnkey Site Planning</option>
          </select>
        </div>

        <div>
          <label htmlFor="product" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
            System Category
          </label>
          <select
            id="product"
            name="product"
            value={formData.product}
            onChange={handleChange}
            className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15"
          >
            {productCategories.map((cat) => (
              <option key={cat.id} value={cat.title}>
                {cat.title}
              </option>
            ))}
            <option value="Multiple / Turnkey Suite">Multiple / Turnkey Suite</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-[#1E3327] mb-1.5">
          Project Details / Requirements
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your facility location, preferred timeline, or technical requirements..."
          className="w-full rounded-xl border border-[#D4E6DB] bg-[#FAFDFB] px-4 py-2.5 text-sm text-[#14291E] focus:border-[#0B6E31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B6E31]/15 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#085426] to-[#138A42] px-8 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(11,110,49,0.25)] hover:brightness-105 transition-all cursor-pointer"
      >
        Submit Inquiry
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const inquiryParam = searchParams.get('inquiry');
  const productParam = searchParams.get('product');
  const initialProduct = productParam || 'MRI Systems';
  const initialInquiryType =
    inquiryParam === 'quote' ? 'Request a Quote' : 'General Product Inquiry';

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-b from-[#F2F9F5] to-white border-b border-[#E3EFE7] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#53695D] mb-4">
            <Link to="/" className="hover:text-[#0B6E31] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#0B6E31] font-semibold">Contact Us</span>
          </div>

          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#074D23] tracking-tight">
              {inquiryParam === 'quote'
                ? 'Request a Custom Quote'
                : 'Get in Touch With RADKART'}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#455B4F] leading-relaxed">
              Connect with our sales and biomedical service team for equipment pricing,
              turnkey site planning, or AMC maintenance support.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#074D23] text-white p-8 space-y-6 shadow-[0_18px_40px_rgba(7,77,35,0.18)]">
              <div>
                <h2 className="text-xl font-bold">Contact Information</h2>
                <p className="mt-1.5 text-sm text-[#CBE7D5]">
                  Our specialists respond to all hospital and diagnostic inquiries within
                  one business day.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#9CE3B6]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A9DAB9] font-medium">Phone & Support Desk</p>
                    <a href="tel:+919876543210" className="text-sm font-semibold hover:underline">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#9CE3B6]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A9DAB9] font-medium">Email</p>
                    <a href="mailto:info@radkart.com" className="text-sm font-semibold hover:underline">
                      info@radkart.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#9CE3B6]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A9DAB9] font-medium">Headquarters</p>
                    <p className="text-sm font-semibold">Mumbai, Maharashtra, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#9CE3B6]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A9DAB9] font-medium">Working Hours</p>
                    <p className="text-sm font-semibold">Mon – Sat: 9:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5FBF7] border border-[#DCECE2] p-6 space-y-2">
              <h3 className="text-sm font-bold text-[#085224]">
                Turnkey Site Planning Included
              </h3>
              <p className="text-xs sm:text-sm text-[#4A6154] leading-relaxed">
                Planning a new MRI or CT suite? Our engineering team provides room layout
                drawings, power load schedules, and radiation/RF shielding guidelines.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#DCECE2] p-6 sm:p-8 lg:p-10 shadow-[0_12px_32px_rgba(11,110,49,0.06)]">
              <ContactForm
                key={`${inquiryParam || ''}-${productParam || ''}`}
                initialProduct={initialProduct}
                initialInquiryType={initialInquiryType}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
