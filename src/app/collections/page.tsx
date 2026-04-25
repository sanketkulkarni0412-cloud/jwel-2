import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Collections() {
  return (
    <>
      <Header />
      <main className="max-w-[1920px] mx-auto px-12 py-12">
        {/* Hero Header */}
        <header className="mb-16 text-center">
          <h1 className="font-h1 text-h1 text-on-surface mb-4">Fine Jewelry Collections</h1>
          <p className="font-body-lg text-body-lg text-tertiary max-w-2xl mx-auto">Discover our curated selection of hand-crafted masterpieces, where heritage craftsmanship meets contemporary elegance.</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-10">
            <div>
              <h4 className="font-label-caps text-label-caps text-on-surface mb-6">Material</h4>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <input className="form-checkbox w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary-fixed-dim" type="checkbox"/>
                  <span className="font-body-md text-sm text-on-surface-variant group-hover:text-primary transition-colors">18k Yellow Gold</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <input className="form-checkbox w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary-fixed-dim" type="checkbox"/>
                  <span className="font-body-md text-sm text-on-surface-variant group-hover:text-primary transition-colors">Platinum</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <input className="form-checkbox w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary-fixed-dim" type="checkbox"/>
                  <span className="font-body-md text-sm text-on-surface-variant group-hover:text-primary transition-colors">Rose Gold</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <input className="form-checkbox w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary-fixed-dim" type="checkbox"/>
                  <span className="font-body-md text-sm text-on-surface-variant group-hover:text-primary transition-colors">White Gold</span>
                </label>
              </div>
            </div>

            <div>
              <h4 className="font-label-caps text-label-caps text-on-surface mb-6">Price Range</h4>
              <div className="space-y-4">
                <input className="w-full h-1 bg-surface-container-highest accent-primary appearance-none cursor-pointer" max="50000" min="500" type="range"/>
                <div className="flex justify-between font-label-caps text-[10px] text-outline">
                  <span>$500</span>
                  <span>$50,000+</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-label-caps text-label-caps text-on-surface mb-6">Product Type</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 border border-primary text-primary font-label-caps text-[10px] cursor-pointer">All</span>
                <span className="px-3 py-1.5 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] hover:border-primary transition-colors cursor-pointer">Rings</span>
                <span className="px-3 py-1.5 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] hover:border-primary transition-colors cursor-pointer">Necklaces</span>
                <span className="px-3 py-1.5 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] hover:border-primary transition-colors cursor-pointer">Bracelets</span>
                <span className="px-3 py-1.5 border border-outline-variant text-on-surface-variant font-label-caps text-[10px] hover:border-primary transition-colors cursor-pointer">Earrings</span>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/30">
              <button className="w-full py-4 bg-primary text-on-primary font-label-caps tracking-widest hover:bg-secondary transition-colors">Apply Filters</button>
              <button className="w-full py-4 mt-2 text-outline font-label-caps text-[10px] hover:text-on-surface transition-colors">Clear All</button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sorting & Stats */}
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-outline-variant/20">
              <span className="font-label-caps text-outline text-[11px]">Showing 24 of 142 results</span>
              <div className="flex items-center space-x-4">
                <span className="font-label-caps text-outline text-[11px]">Sort By:</span>
                <select className="bg-transparent border-none font-label-caps text-[11px] text-on-surface focus:ring-0 cursor-pointer">
                  <option>Featured</option>
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
              {/* Product 1 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-white overflow-hidden flex items-center justify-center p-8 border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                  <img alt="Aurelia Solitaire" className="w-full h-full object-contain transition-transform duration-800 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAbhmre2ldD9P6_9xu6Y2_-l6bcnMNErlrig2qFuGQvXyByeD71Xt7PdoWnFbo_ydLGH0DwdOwGNvIeYRTRGdLBRcKMw4Si8i7lkEIGd4Q35X7GDhRFY95Pq8Hp9ujqXjfSdOFiKtA6UwNxKSJ7jI0H9AgM5Pe5dsAQx39Nm9oAskeq4BG1gbcZKiMGfGNJkBbhuNmPAQz63esMmJH2LbKRzF3opgdxlyVNb0IZui0fpPaEIyppJJvWNa4-bzC3tjW81wJvUvUVMTV"/>
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <button className="bg-white/95 text-on-surface px-8 py-3 font-label-caps text-[11px] tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="font-label-caps text-[10px] text-outline mb-2">Bespoke Collection</p>
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">Aurelia Diamond Solitaire</h3>
                  <p className="text-primary-container font-body-lg text-lg tracking-wider">$14,500</p>
                </div>
              </div>

              {/* Product 2 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-white overflow-hidden flex items-center justify-center p-8 border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                  <img alt="Celestial Pendant" className="w-full h-full object-contain transition-transform duration-800 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMRX46HVhSOVIfu2wmaAmvfcEAgFoLcTU0zWupm6aji0fy3FyCNNi5jeqq5MBvLnvIaMm6DUQ8t-s3tkBVySkTeG-0bLn1fFeurLIGTG8bQEU_O__Y9xXR5vZ7GRSKhlovRH0KGbZd8ME-ZT1ZeZV5DlA3-F_NMTMVGptuPk4DZ4_pDi2wh6und3ChF_4qZEEac-XfFCcwb5p0lciC5s2ebij8SV8rJfUOUk6ptu4KjiS0Mgy4poi0AApmePN2k3I0m3y-NGBqsN7C"/>
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <button className="bg-white/95 text-on-surface px-8 py-3 font-label-caps text-[11px] tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="font-label-caps text-[10px] text-outline mb-2">High Jewelry</p>
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">Celestial Gold Pendant</h3>
                  <p className="text-primary-container font-body-lg text-lg tracking-wider">$8,200</p>
                </div>
              </div>

              {/* Product 3 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-white overflow-hidden flex items-center justify-center p-8 border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                  <img alt="Imperial Drop Earrings" className="w-full h-full object-contain transition-transform duration-800 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6Qy8vPi1VZ7H3i6TsC4S3Iktc22ZmInjs2owyxgv9cc89A-_gVusJMYr5BRAzWRwhiZ1PaZ9jVYbzqHXMFHEeP8zTn-oT6Wgt2NKr-26YhLxUG-ggA78SkknsXdrynlgOPKGownp3KjnSMYumo3YJz35Pt_byl-h8xE6pvt5bwnuPQPCoeAB9JhI10ItfRrz4L_uVPTR513Uz2myeNYvZN6CQ2ispqFQfbGmBMsTjKEhAV81TElNO3qfW8ZX0VnqiLNCm8Qk8QY77"/>
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <button className="bg-white/95 text-on-surface px-8 py-3 font-label-caps text-[11px] tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="font-label-caps text-[10px] text-outline mb-2">Heritage</p>
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">Imperial Sapphire Drops</h3>
                  <p className="text-primary-container font-body-lg text-lg tracking-wider">$22,400</p>
                </div>
              </div>

              {/* Product 4 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-white overflow-hidden flex items-center justify-center p-8 border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                  <img alt="Eclipse Bracelet" className="w-full h-full object-contain transition-transform duration-800 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcF6tT_ZN9hu4LaZdNaL6y6KAEgeAeQF_M8_Pm76ay9FYGbqz6h4gPRDaK11Ai4YY4P3wPsPn7F8PaBArFf2X8Y84vSy6FTAQLOeJ_Z4-kF5hKYhg24IVpVMVoEUDWBG3NL_Rq4ENkVgO8P-9-4DnqRRWxKhOViOZ8u02_4qPIq2nbBJJ02Rgf9vQzjnbvg_9ZFoPfReGXgcofq2syPrYjd0PCaV0WkkJfGi9k6w61H73fnTM-zRZW00LM34nvwILvdytB6hq-FGzQ"/>
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <button className="bg-white/95 text-on-surface px-8 py-3 font-label-caps text-[11px] tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="font-label-caps text-[10px] text-outline mb-2">Collections</p>
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">Eclipse Rose Gold Link</h3>
                  <p className="text-primary-container font-body-lg text-lg tracking-wider">$4,800</p>
                </div>
              </div>

              {/* Product 5 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-white overflow-hidden flex items-center justify-center p-8 border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                  <img alt="Legacy Ring" className="w-full h-full object-contain transition-transform duration-800 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNNllF_NJAm_mFNYAGX8O2roE4bbMp0z7wgnS8Z7KMegAt4pWw6eqZqylfQjaSM6W1iNKVUE0UaVmI4aov9rYaCzctgNFAkbp7t6HDBg3-LqRH0ryOltXlB4pF2eEYzPN25UjyQePddqgVKuCkv15Ka1tTvD2MraRf4jXV-Gjbaq6sNQNTo_YFG6KBpz-CCGw3T2gF8z7PhShBZk1Lf83FyXwtv8ZAHNb_xOD-65X6-ivv6vVN-AQznuuSqkaIgbcQKVBI_pcSKR81"/>
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <button className="bg-white/95 text-on-surface px-8 py-3 font-label-caps text-[11px] tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="font-label-caps text-[10px] text-outline mb-2">Bridal</p>
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">Legacy Emerald Cut</h3>
                  <p className="text-primary-container font-body-lg text-lg tracking-wider">$19,200</p>
                </div>
              </div>

              {/* Product 6 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-white overflow-hidden flex items-center justify-center p-8 border border-stone-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
                  <img alt="Starlight Bracelet" className="w-full h-full object-contain transition-transform duration-800 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbC_DTuEb_QXlnS3HpgFxk7jClkUr2WkUbOCGvWs9lXb6__7bkR0my7frAACT0t5iO_rJnlwJZ2U_XI9x0dlsaA-qLde25AxcsF5gjLtqudF2AxVsexRd0kITVLsGv4dN8cGYZL1kmFj_H_xIVgaOq7y_RIxxf32c933NHYNoFhlvf9-kI9GiPDtpXuFZoKJIiX5elPn_AH6htSl7CGUb2KPlhTJn_ynCPqTUe7XkWcpfxa-AQ-QkIP4HIPku7g7tz5-J7jWo-nBfl"/>
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <button className="bg-white/95 text-on-surface px-8 py-3 font-label-caps text-[11px] tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</button>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="font-label-caps text-[10px] text-outline mb-2">Collections</p>
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">Starlight Diamond Line</h3>
                  <p className="text-primary-container font-body-lg text-lg tracking-wider">$31,000</p>
                </div>
              </div>
            </div>

            {/* Pagination */}
            <nav className="mt-24 flex items-center justify-center space-x-8">
              <button className="flex items-center font-label-caps text-[11px] text-outline hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined mr-2">arrow_back</span> Previous
              </button>
              <div className="flex items-center space-x-6">
                <span className="font-label-caps text-[11px] text-primary border-b border-primary pb-0.5">1</span>
                <span className="font-label-caps text-[11px] text-outline hover:text-on-surface cursor-pointer">2</span>
                <span className="font-label-caps text-[11px] text-outline hover:text-on-surface cursor-pointer">3</span>
                <span className="font-label-caps text-[11px] text-outline">...</span>
                <span className="font-label-caps text-[11px] text-outline hover:text-on-surface cursor-pointer">12</span>
              </div>
              <button className="flex items-center font-label-caps text-[11px] text-outline hover:text-on-surface transition-colors">
                Next <span className="material-symbols-outlined ml-2">arrow_forward</span>
              </button>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
