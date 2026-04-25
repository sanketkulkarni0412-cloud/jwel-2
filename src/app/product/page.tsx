import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ProductDetail() {
  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto px-margin-desktop py-12">
        {/* Breadcrumbs */}
        <nav className="flex gap-4 items-center mb-12 text-stone-500">
          <a className="font-label-caps text-label-caps hover:text-primary transition-colors" href="/">Home</a>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <a className="font-label-caps text-label-caps hover:text-primary transition-colors" href="/collections">Collections</a>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="font-label-caps text-label-caps text-stone-900">The Constellation Necklace</span>
        </nav>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-section-gap">
          {/* Image Gallery (Left) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low group">
              <img alt="Main View" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqQBQSwfDlsKYG4YOpesqS-C8z3FPjaVOJnKjq0KKwVqVH3M3QaYBZjfQac5r4exYLHHD7YkwUkyPo4f9D6jH10018s3CS5faSSAt6uyEWsCYiYDenxBHHedNe1f5CesOtLPv7JIMGZrXpcxdWEfkRzs4lsp5WW-KgixECeOq2yIDUXgbDYil-CFTCMRa-k39IlV-bJt0TrHHb4DKWdxhH6-hJv3y27nSL4_HxEhMu2j3Y9LasGxBESuzSBRuIjGRsmmwxBNDSP9pY"/>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-low cursor-pointer border border-transparent hover:border-primary-container transition-all">
                <img alt="Side View" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd5V76kQvR9ZGb6AYO4Q6fnJ0xTZJcTVz5hYM5BaCEiS_nPWLJEEaJCl5KZbwJrbctL03lC-NmjPh2AzofE68FRpTj7AHiYjUzDDgmYAcmQUxfMjk_nuBNJZjbcJA9j58H-JjeCNHILnqj_HUylOXBI6Ky3TTLQYIkTlXBjjT5A2b-YRrAw95U0aq4ceCIO6cLjPSI3rgC4As3E-H7IsUEEop18M0eqD_ub7paNTkBpbEJVQDQKoCxIplvs7XsvGm3yDsUCvUSjwYL"/>
              </div>
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-low cursor-pointer border border-transparent hover:border-primary-container transition-all">
                <img alt="Model View" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtsiEZep2VqOZTMte7nZakN9oiNl7t5nJt9vYTgc7_nXlR8ni1vG67-3KXzNXs4KFVjqCjXbp4jlPBZ0DxR3fe-KONwvNfdDiXdaOR1NqNKQ4T1h4XBzNHZqBhzNiw9J-1GmaxNfpNgc8xJ03zp6Yc7-bbUCEeL5_wQqIoUw3Bgpd5dXUm4UfIhrqsJGZBIRqiUWoayke2WcPTxyu4CEYv2eBlOAnVDaxnXnR53aZTObVIdSIcYCOYmHOa8sJoOfb3rrdvWZA3_pZZ"/>
              </div>
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-low cursor-pointer border border-transparent hover:border-primary-container transition-all relative">
                <img alt="Detail View" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW_vu9Olqnc5r_vPvMtBTEq2D4wqYOjYU3Wpn_tN9-a0QzjevvPzayTyIO7QqeBUSecZS98yofSmQ2f6uqtWt8MKCrbWyYisWEj_3T1Hhk1z8aKzA5QAWJqJB2_VSNOXL-T9uSb0_Yi7_Z1osduQP4wWTbUG4aMSjbi-_DVUDJOSQ_ZAmjAttzIHJIqsVgEKc1J3RzaJ-kM4zvUOoR9mLdLZpt6Tj5n1c0twLkAKw_kTltsuKoB6BCNm5T4_2wzuFM26FBlLbTKy7t"/>
                <div className="absolute inset-0 bg-stone-900/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-3xl">play_circle</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details (Right) */}
          <div className="lg:col-span-5 flex flex-col pt-4">
            <div className="mb-8">
              <p className="font-label-caps text-label-caps text-primary tracking-[0.25em] mb-4">THE CELESTIAL COLLECTION</p>
              <h1 className="font-display-xl text-[48px] leading-tight text-on-surface mb-2">The Constellation Necklace</h1>
              <p className="font-h2 text-h2 text-primary-container font-medium">$24,500.00</p>
            </div>
            <div className="space-y-8 mb-12">
              <p className="font-body-lg text-body-lg text-stone-600 leading-relaxed">
                Inspired by the brilliance of the winter night sky, this piece features a cascading arrangement of pear and brilliant-cut diamonds, meticulously set in 18k white gold to create an ethereal shimmering effect.
              </p>
              <div className="space-y-4 border-y border-stone-200 py-8">
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-stone-500">MATERIAL</span>
                  <span className="font-body-md text-stone-900">18k White Gold</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-stone-500">TOTAL CARAT WEIGHT</span>
                  <span className="font-body-md text-stone-900">4.25 Carats</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-stone-500">CLARITY</span>
                  <span className="font-body-md text-stone-900">VVS1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-stone-500">LENGTH</span>
                  <span className="font-body-md text-stone-900">16-18" Adjustable</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <button className="w-full bg-primary-container text-on-primary-fixed py-6 font-label-caps text-sm tracking-[0.2em] transition-all hover:bg-[#C5A028] active:scale-[0.98]">
                ADD TO BAG
              </button>
              <button className="w-full border border-primary-container text-primary py-6 font-label-caps text-sm tracking-[0.2em] transition-all hover:bg-stone-50 active:scale-[0.98]">
                BOOK A PRIVATE VIEWING
              </button>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-stone-200 pt-8">
              <div className="text-center">
                <span className="material-symbols-outlined text-primary-container mb-2">verified</span>
                <p className="font-label-caps text-[10px] text-stone-500">GIA CERTIFIED</p>
              </div>
              <div className="text-center">
                <span className="material-symbols-outlined text-primary-container mb-2">local_shipping</span>
                <p className="font-label-caps text-[10px] text-stone-500">INSURED SHIPPING</p>
              </div>
              <div className="text-center">
                <span className="material-symbols-outlined text-primary-container mb-2">inventory_2</span>
                <p className="font-label-caps text-[10px] text-stone-500">LIFETIME CARE</p>
              </div>
            </div>
          </div>
        </section>

        {/* Complete the Look */}
        <section className="mb-section-gap">
          <div className="text-center mb-16">
            <p className="font-label-caps text-label-caps text-stone-400 mb-2">CURATED PAIRINGS</p>
            <h2 className="font-h1 text-h1">Complete the Look</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6">
                <img alt="Stud Earrings" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2pIfVvTo1mjKstJxJ2tCndI-TfQ0nH4s0uZO0He5eDCumm71OjklPqByRFH-cXq8ecCLupqBAOZ9N_u6yCfoK4vQO3Dr8A8ODKHQcLAnqKOUq2CxGtdH2M02YLMtwEQrFh58dxyVEGQsD8iJsQgF1MOH4ZHfBl7VhU9CD3EQeINAI5rsD5WIG5mOr8GaGjFGZmZy3z7i-4QmLHTjybfIMcxcTVzthq5pqxxEBAm0wmB-_x7hDs6PcknrgH0aa-rzjfOlaNNodj7K0"/>
              </div>
              <div className="text-center">
                <h3 className="font-h3 text-h3 text-lg mb-1">Constellation Studs</h3>
                <p className="font-body-md text-primary-container">$8,200</p>
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6">
                <img alt="Bracelet" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwC8vdnNGMf_fz1xjY2JeXoaAoNCQp_3PoDCuXX-PA8zcKIBgPF47_xhxcvHp6Jujo9zLRWk5_wIPCREH0WjY49evpcghMGngnc2V-1RTvU6m2Dnlut7fnO5RSJ28fRjw9MzIFVPcmc53PTOTvAMXBcGZxpdPeZkI3gJvy3S2I_50Aptfi5icme6S7VWsL4sEOv3qWX-YbEoqMaYlTZwhiB34Obtq9kyNBrx-BYUYndZ9g3YeRCuu4jTGfnSbrFEPXrZRLETXmNT7w"/>
              </div>
              <div className="text-center">
                <h3 className="font-h3 text-h3 text-lg mb-1">Stardust Tennis Bracelet</h3>
                <p className="font-body-md text-primary-container">$12,400</p>
              </div>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6">
                <img alt="Ring" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC0mWTfLjX3yx7eZ5EfHkt-bnfczau4rSkrRV_QcxfNffnDOAvIhyRhorUwgDgSAUmHQF5zqz-Ajiv0cPZlz9Netc5yAbF8SiUK8OaG5Au2by_Rce1_TF5ccZIFvQeUP_tPx1lDV0fOMhMrdnL9VD2Y4I0vPSUC0g1rQzepQLQhl5wTCDNX3TUbLsBni7ptrdPIciABpblxQC8EKCrxSu6Ioz9gBALvoVNQzz83UMTjknYnT3RvmlahN7CyDWG5SeyHngQrLQKiQhw"/>
              </div>
              <div className="text-center">
                <h3 className="font-h3 text-h3 text-lg mb-1">Pavé Halo Ring</h3>
                <p className="font-body-md text-primary-container">$6,900</p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews and FAQ */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Reviews */}
          <div>
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-h2 text-h2 mb-4">Client Appraisals</h2>
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-500">
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  </div>
                  <span className="font-body-md text-stone-500">4.9 / 5 (12 Reviews)</span>
                </div>
              </div>
            </div>
            <div className="space-y-12">
              <div className="border-b border-stone-100 pb-8">
                <p className="font-h3 text-lg italic mb-4">&quot;A masterpiece of light. The way the diamonds capture the slightest movement is breathtaking. Pure artistry.&quot;</p>
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-stone-900">ELEANOR V.</span>
                  <span className="font-body-md text-stone-400 text-xs">February 2024</span>
                </div>
              </div>
              <div className="border-b border-stone-100 pb-8">
                <p className="font-h3 text-lg italic mb-4">&quot;The craftsmanship is evident in every link. It feels substantial yet incredibly delicate on the neck.&quot;</p>
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-stone-900">MARCUS R.</span>
                  <span className="font-body-md text-stone-400 text-xs">December 2023</span>
                </div>
              </div>
            </div>
            <button className="mt-8 font-label-caps text-label-caps text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity">READ ALL REVIEWS</button>
          </div>
          {/* FAQ Accordion */}
          <div>
            <h2 className="font-h2 text-h2 mb-12">Care & Services</h2>
            <div className="space-y-1">
              <div className="border-b border-stone-200">
                <button className="w-full flex justify-between items-center py-6 text-left group">
                  <span className="font-body-lg text-stone-900 group-hover:text-primary transition-colors">How should I care for my diamonds?</span>
                  <span className="material-symbols-outlined text-stone-400">expand_more</span>
                </button>
              </div>
              <div className="border-b border-stone-200">
                <button className="w-full flex justify-between items-center py-6 text-left group">
                  <span className="font-body-lg text-stone-900 group-hover:text-primary transition-colors">Shipping and Security</span>
                  <span className="material-symbols-outlined text-stone-400">expand_more</span>
                </button>
              </div>
              <div className="border-b border-stone-200">
                <button className="w-full flex justify-between items-center py-6 text-left group">
                  <span className="font-body-lg text-stone-900 group-hover:text-primary transition-colors">Returns & Exchanges</span>
                  <span className="material-symbols-outlined text-stone-400">expand_more</span>
                </button>
              </div>
              <div className="border-b border-stone-200">
                <button className="w-full flex justify-between items-center py-6 text-left group">
                  <span className="font-body-lg text-stone-900 group-hover:text-primary transition-colors">Bespoke Adjustments</span>
                  <span className="material-symbols-outlined text-stone-400">expand_more</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
