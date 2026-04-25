import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Gifting() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Banner */}
        <section className="relative h-[819px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img alt="Luxury Gifting Hero" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH3g8mdTgPR4DuKO78QM5rEnMfvVKvEqQ6xxeNSYfA0abOAFY3X3zUSaBpH84HTWLeFoth7k7iwfGd6GIyJb3y0w03_vEEf-SHVOjB5oS27VFPvfjyvzA2HcbDRqOhyhVfmSH2wjKkKtXDUj2PWVYKDMrXTDvFvv8yXKeqGF9rvWeZ4yitjDaTNGpmissJLJpADEWJtsbWQPszrc8YE2imBhvc-KYgDQSiJUrgUQPgmSQtlTdL1Hwh3glAOCO2tC7xEG3lo2hapsSP" />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          <div className="relative z-10 text-center px-4">
            <span className="font-label-caps text-white mb-6 block tracking-[0.4em]">The Art of Giving</span>
            <h1 className="font-h1 text-white text-5xl md:text-7xl mb-8">Memories Captured in Gold</h1>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="px-10 py-4 bg-primary-container text-on-primary-container font-label-caps hover:bg-[#C5A028] transition-all shadow-xl">Explore the Gift Guide</button>
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-32 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Gift for Her */}
            <div className="group relative overflow-hidden aspect-[3/4] flex flex-col justify-end p-12 bg-neutral-50">
              <img alt="Gifts for Her" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABhBsqQd-TFu64wuLhssEo01FO04y0CCq39iEDpr1aC51CjbecacJwzqMr1zqz0gLTQ7ME31qE3t5JNcQVvx-sO57IT_7tX-0wj8igtBbj6F1KA-ZjVBM12lpcL5Aq3etizUMIZRx07xW2vPX2CmAvWmXqrZjNStvqYdnHvQT2RUdYaf1fa7T6S-XgSKF-k78vVe4dwdTsyGJLeI0pnzDElhkNO5SyxMlATWjej9wSyblTGiKZV_anpzbzScM8mbEo_iKZ-gHo9ZAp" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="relative z-10 text-white">
                <h2 className="font-h2 text-3xl mb-4">Gifts for Her</h2>
                <a className="font-label-caps border-b border-white pb-1 inline-block hover:text-yellow-400 hover:border-yellow-400 transition-colors" href="/collections">Shop Selection</a>
              </div>
            </div>

            {/* Gift for Him */}
            <div className="group relative overflow-hidden aspect-[3/4] flex flex-col justify-end p-12 bg-neutral-50">
              <img alt="Gifts for Him" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS_eEzz_X1ijnmnvfulfTCq2pCJnGwwrmHEOOm3eFEPjQn4Hpm1-jQ9lGdMoNF5sv1tGrGZNjSM9wIBS9NBQbu8s0TwdBcdqO3wYZ45MyXj6TqHFfQ3BtB61ZVe-mpj9T-pVp58avp3a6SbMyd1ZMsWQ0MYzsdGSG7-h6c1Z4vnRLzNZIz_RlSAOZaHs250VXNxgIbJwhqvYqCpZdt8_JZ3w_QiSGF3urjESYZ3_ve8OkxBNgpDFfw16LTx9G889JFhfTFRxcl1hhh" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="relative z-10 text-white">
                <h2 className="font-h2 text-3xl mb-4">Gifts for Him</h2>
                <a className="font-label-caps border-b border-white pb-1 inline-block hover:text-yellow-400 hover:border-yellow-400 transition-colors" href="/collections">Shop Selection</a>
              </div>
            </div>

            {/* Wedding Gifts */}
            <div className="group relative overflow-hidden aspect-[3/4] flex flex-col justify-end p-12 bg-neutral-50">
              <img alt="Wedding Gifts" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9kW0rBLWdt2N1QgxWk8tXIKYr8AwD_F5A9rAGO6yS2jk-Sao4sV0pq6SAY6HWvYkNyhZK0ivRUtnIMVL5yimNJjzzFpBzOBSU84wDpQEF8uIn5MyGBb8BBoyfLdL_ct-CY19CbZxEBvg7D032bBAjuWKHTwQ3IMZD7Le0idzmk5cS8gQXldR5jOk1Xubxw_Nkh6B4RwmGWEXOl7So0eUvCr7LYWCGDYjqzHOPInQgOhLRDk8JM0m0TA_QFK8mVefXxwUE22z3wb_O" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="relative z-10 text-white">
                <h2 className="font-h2 text-3xl mb-4">Wedding Gifts</h2>
                <a className="font-label-caps border-b border-white pb-1 inline-block hover:text-yellow-400 hover:border-yellow-400 transition-colors" href="/collections">Shop Selection</a>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Selection: Under $1,000 */}
        <section className="bg-neutral-50 py-32 px-8 md:px-16 overflow-hidden">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <span className="font-label-caps text-yellow-600 mb-4 block">Affordable Elegance</span>
                <h2 className="font-h1 text-4xl mb-6">Gifts Under $1,000</h2>
                <p className="font-body-md text-neutral-600 leading-relaxed">Exquisite craftsmanship within reach. Discover our selection of fine jewellery essentials designed to be cherished for a lifetime.</p>
              </div>
              <button className="font-label-caps text-yellow-600 border-b border-yellow-600 pb-1 hover:text-yellow-700 transition-colors">View All Under $1,000</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Product 1 */}
              <div className="bg-white p-6 transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-neutral-100">
                <div className="aspect-square bg-neutral-50 mb-8 flex items-center justify-center overflow-hidden">
                  <img alt="Solitaire Gold Pendant" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkwmuhW714LiSBZEZRA5MkK-_FRL2Zj8wfifTpNJIFBLdHnucrHY-beaQ7Qet17i3hsIzptjAPNLWuCl0E1VGDIvwqRj_VCAAVGnTBbJmtzx7eIYfeJvNlMWXUyzG9yzE7KYFcZ_zCN5fxeVa69bC0b3VdcijrXSPXyliflU8iN00wCKoZRfI_IUtZM26vPw6QFlOxYUQAEwLIqVRMJvEA3d3DYH6YWwfknzqZi6Gr6TcdlRO1-2tM9SIVzFgjgOuYImgAl83TKW8n" />
                </div>
                <div className="text-center">
                  <h3 className="font-h3 text-lg mb-2">Solitaire Gold Pendant</h3>
                  <p className="font-label-caps text-neutral-500 mb-4">$850</p>
                  <button className="font-label-caps text-[10px] text-yellow-600 tracking-widest hover:underline underline-offset-4">Add to Bag</button>
                </div>
              </div>

              {/* Product 2 */}
              <div className="bg-white p-6 transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-neutral-100">
                <div className="aspect-square bg-neutral-50 mb-8 flex items-center justify-center overflow-hidden">
                  <img alt="Classic 18k Gold Hoops" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr0frahynlhPDLfU332YxND7z-Dzg79M6nWfYGx_DVdcTTW7Iai6q5kK2magdnDKaGHetpuZ5TfVmi20GQB4UuUyXXr122Z74WDZi_L9hNMolaBdadLQ8i0Ft5MS-5OOYSEV1cSuAoIK01KG4ajISa8EzYzxFqpMB-E--NWw6bmvmpq6Rz7h50ZCj7RdrpmoCCB84LH4Axf6tj5A6_NVb97qt_kb-ISz70eCRQbNC_pjz9fT4WTkR_JZRfxF-Vbz2CC4fgIAej5wuz" />
                </div>
                <div className="text-center">
                  <h3 className="font-h3 text-lg mb-2">Classic 18k Gold Hoops</h3>
                  <p className="font-label-caps text-neutral-500 mb-4">$620</p>
                  <button className="font-label-caps text-[10px] text-yellow-600 tracking-widest hover:underline underline-offset-4">Add to Bag</button>
                </div>
              </div>

              {/* Product 3 */}
              <div className="bg-white p-6 transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-neutral-100">
                <div className="aspect-square bg-neutral-50 mb-8 flex items-center justify-center overflow-hidden">
                  <img alt="Pearl Essence Bracelet" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgHhYH3FWmY9ja3aIyrOeVBxuZHuK3_E2Hv6ZrN8an69mBbjz5RVV0fyNWRt4-1fBnFMG3f15hsww5B9TXLsC-4Ke33Ra2IG42B7MwCdj0parEILUD7xRTpGkgbL43kCceQnzKoVYX-QaF7ErqhVZq-JCZoajc4MoH76G6WfL4KeEoh3wsRL6P1TsuOKcdpYrK3b_KKuzHwi9kVGchvjNg0F3ZzSue09mPyEVpdXiSSTPDrlB6jg6CWi2H2Q-TUKjcq5gQPX3yVpk-" />
                </div>
                <div className="text-center">
                  <h3 className="font-h3 text-lg mb-2">Pearl Essence Bracelet</h3>
                  <p className="font-label-caps text-neutral-500 mb-4">$490</p>
                  <button className="font-label-caps text-[10px] text-yellow-600 tracking-widest hover:underline underline-offset-4">Add to Bag</button>
                </div>
              </div>

              {/* Product 4 */}
              <div className="bg-white p-6 transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-neutral-100">
                <div className="aspect-square bg-neutral-50 mb-8 flex items-center justify-center overflow-hidden">
                  <img alt="Engraved Heritage Band" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb_PMY-YrDnMDICeO_mwP2l9YBK8QfoEqCMuvt6YCeMtNoPhlDcvwROMk0UBB1pcfcavyKsq3T7xlvIvDtxppB7QW0eAXmoxS88BlydqPRaVOd-FyvBCMPC7RLLPioXtJF2MvAgf0x7zwKO0llSqpvGQBoW5o4P0-eTtechztFko6ZJkljRixz8Zgmf6uYmNsIu2fd-iT-0VcNqvwuo9YFkcsq4hJnRzJkxOrCXnXD04q4TonOVvM5rMeUMZCA05sOpiamKoE79O7D" />
                </div>
                <div className="text-center">
                  <h3 className="font-h3 text-lg mb-2">Engraved Heritage Band</h3>
                  <p className="font-label-caps text-neutral-500 mb-4">$950</p>
                  <button className="font-label-caps text-[10px] text-yellow-600 tracking-widest hover:underline underline-offset-4">Add to Bag</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gift Wrapping Section */}
        <section className="max-w-[1440px] mx-auto px-8 md:px-16 py-32 flex flex-col md:flex-row items-center gap-24">
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <div className="relative">
              <img alt="Gift Wrapping" className="w-full aspect-[4/5] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIgf7V9CZW-5uBi4y8bskRKRLVzpkHui6wVyE2nr0nHLb4uVQFI0iwRgf11CWvMEutV0tHs-GlVrxOGTIOAVC3czVh_BzcbDoyqIMXfUcgKjPxOFUrXORMVjtqRz6CyFtxyW8RQi3Wtpky_AnW70VAqJ4TKQEPcuxoluScbIjAOSWLLYqSGk8AllIITXDW8_tGu4jW-iwoOuAGcvQDHFY2p0vzFUoLiBCyFKYt_3SPaDriqdJIiDOnmHs3KunSYCyxmLKsH6UJ01nx" />
              <div className="absolute -bottom-12 -right-12 w-64 h-64 border border-yellow-600/20 hidden lg:block"></div>
            </div>
          </div>
          <div className="w-full md:w-1/2 order-1 md:order-2">
            <span className="font-label-caps text-yellow-600 mb-4 block">The Aura & Gilded Experience</span>
            <h2 className="font-h1 text-5xl mb-8 leading-tight">Exquisite Gift Wrapping</h2>
            <p className="font-body-lg text-neutral-600 mb-10 leading-relaxed">Every purchase from Aura & Gilded arrives in our signature champagne-toned packaging, hand-tied with a silk gold ribbon. We believe the presentation should be as breathtaking as the treasure within.</p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-yellow-600">check_circle</span>
                <p className="font-label-caps text-neutral-700">Signature Luxe Box</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-yellow-600">check_circle</span>
                <p className="font-label-caps text-neutral-700">Handwritten Calligraphy Note</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-yellow-600">check_circle</span>
                <p className="font-label-caps text-neutral-700">Protective Suede Pouch</p>
              </div>
            </div>
            
            <button className="font-label-caps border border-yellow-600 px-12 py-5 text-yellow-600 hover:bg-yellow-600 hover:text-white transition-all duration-500">Discover Our Services</button>
          </div>
        </section>

        {/* Occasion Banner */}
        <section className="relative h-[500px] flex items-center justify-center text-center overflow-hidden mb-32">
          <img alt="Special Occasions" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-piOiSHkmdm29uM2a1RXKJpkHQOdSvk0wHE6SuD4DPPGSebq9Yx5Elxug6KK0jLRL1_xBjRdWctI0e_E1NMmfABeBcxyvO19oNvaOMD06dTwrHSsESYfP4a81S5LJ1TEhpMWDisXsQC8nRz-PnBOyLERB0qL8-0aA_AdGE019cdKQZGeADHK7T4sSP9Z_iyj1JnQTdW7I45uklQUMy9dgqF1O6HlgKbnhI2OGQc2jz7UHZaipLprZCf6jSR4hf7C8eBkIJJa8C8XE" />
          <div className="absolute inset-0 bg-neutral-900/40"></div>
          
          <div className="relative z-10 px-4 max-w-2xl">
            <h2 className="font-h1 text-white text-4xl mb-6">Celebrate Life's Milestones</h2>
            <p className="font-body-lg text-white/90 mb-8">From anniversaries to graduations, find the perfect emblem for your most significant moments.</p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="/collections" className="font-label-caps text-white border-b border-white pb-1 hover:text-yellow-400 hover:border-yellow-400 transition-colors">Anniversary</a>
              <a href="/collections" className="font-label-caps text-white border-b border-white pb-1 hover:text-yellow-400 hover:border-yellow-400 transition-colors">Birthday</a>
              <a href="/collections" className="font-label-caps text-white border-b border-white pb-1 hover:text-yellow-400 hover:border-yellow-400 transition-colors">Engagement</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
