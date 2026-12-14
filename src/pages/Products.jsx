import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Layers } from 'lucide-react';
import { productCategories } from '../data/productsData';
import CTASection from '../components/CTASection';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';

  const visibleCategories =
    activeCategory === 'all'
      ? productCategories
      : productCategories.filter((cat) => cat.id === activeCategory);

  const displayList = visibleCategories.length > 0 ? visibleCategories : productCategories;

  const handleFilter = (categoryId) => {
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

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
            <span className="text-[#0B6E31] font-semibold">Products</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#074D23] tracking-tight">
                Medical Imaging Systems
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#455B4F] leading-relaxed">
                State-of-the-art diagnostic equipment engineered for clarity, low dose,
                and dependable clinical throughput.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleFilter('all')}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#0B6E31] text-white shadow-sm'
                    : 'bg-white border border-[#D4E6DB] text-[#1E3327] hover:bg-[#EBF6EF]'
                }`}
              >
                All Systems
              </button>
              {productCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleFilter(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#0B6E31] text-white shadow-sm'
                      : 'bg-white border border-[#D4E6DB] text-[#1E3327] hover:bg-[#EBF6EF]'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {displayList.map((category, index) => (
          <div
            key={category.id}
            className="rounded-3xl border border-[#DCECE2] bg-white shadow-[0_12px_32px_rgba(11,110,49,0.06)] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Image Panel */}
              <div
                className={`lg:col-span-5 bg-[#F2F8F4] relative min-h-[260px] ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover min-h-[260px] lg:min-h-[380px]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-xs px-3.5 py-1 text-xs font-bold text-[#085224] shadow-sm border border-[#D7EAE0]">
                  {category.badge}
                </span>
              </div>

              {/* Details Panel */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#085224]">
                      {category.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#138A42]">
                      {category.shortDesc}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#445A4D] leading-relaxed">
                    {category.overview}
                  </p>

                  {/* Key Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {category.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#243B2E]">
                        <CheckCircle2 className="w-4 h-4 text-[#0B6E31] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Available Models */}
                  <div className="pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#53695D] mb-3 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0B6E31]" />
                      Featured Configurations
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {category.models.map((model) => (
                        <div
                          key={model.name}
                          className="rounded-2xl bg-[#F6FBF8] border border-[#DCECE2] p-4 space-y-1.5"
                        >
                          <p className="text-sm font-bold text-[#085224]">{model.name}</p>
                          <p className="text-[11px] font-semibold text-[#138A42]">{model.spec}</p>
                          <p className="text-xs text-[#53695D] leading-relaxed">
                            {model.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E8F2EC]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A6154]">
                    <ShieldCheck className="w-4 h-4 text-[#0B6E31]" />
                    Includes installation, calibration & warranty coverage
                  </span>

                  <Link
                    to={`/contact?inquiry=quote&product=${encodeURIComponent(category.title)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#085426] to-[#138A42] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105 transition-all"
                  >
                    Request Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <CTASection
        title="Need Help Selecting the Right System?"
        subtitle="Speak with our biomedical specialists for site compatibility checks and tailored pricing."
        buttonText="Get a Quote"
        buttonTo="/contact?inquiry=quote"
      />
    </div>
  );
}
