import { Link } from 'react-router-dom';
import { HeartPulse, ArrowRight } from 'lucide-react';

export default function CTASection({
  title = 'Let’s Build a Healthier Future Together',
  subtitle = 'Get in touch with our team for product inquiries, support or a custom solution.',
  buttonText = 'Contact Us',
  buttonTo = '/contact',
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#064E23] via-[#0B6E31] to-[#11873F] px-6 py-8 sm:px-10 sm:py-10 shadow-[0_18px_40px_rgba(11,110,49,0.22)]">
        {/* Subtle decorative waves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -bottom-24 w-64 h-64 rounded-full bg-[#7BE3A5]/10 blur-2xl"
        />

        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <HeartPulse className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.75]" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-white tracking-tight">
                {title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#D6F0DF] max-w-2xl">
                {subtitle}
              </p>
            </div>
          </div>

          <Link
            to={buttonTo}
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#085224] shadow-md hover:bg-[#EBF6EF] hover:scale-[1.02] transition-all duration-200"
          >
            {buttonText}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
