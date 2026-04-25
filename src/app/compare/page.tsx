import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Compare() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop mb-16 text-center">
          <p className="font-label-caps text-label-caps text-primary mb-4">Curated Selection</p>
          <h1 className="font-h1 text-h1 text-on-surface mb-6">Compare Necklaces</h1>
          <div className="w-12 h-[1px] bg-primary-container mx-auto"></div>
        </section>

        {/* Comparison Table */}
        <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop overflow-x-auto">
          <div className="min-w-[800px]">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="w-1/4 p-6 text-left border-b border-neutral-100"></th>
                  <th className="w-1/4 p-6 border-b border-neutral-100 align-top">
                    <div className="space-y-4">
                      <div className="aspect-square bg-surface-container overflow-hidden rounded">
                        <img alt="Celestial Radiance Necklace" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALumsQUG7_8vxYf4IO2igp2kUATpa6lOD8IHGwG65wrm52ftgSXA7q17gPHHF-hpPPY28lDClWLYyxOKsCLYqgPiDi494yMTlknyraAVQXsiC21cRwTDolCq581t5caBtpDyk3Ek80NkUxBRwjK23bSSzzDLRqDCqdQZhMiIxjaVthoVwhaC1Y6uOpWmHVWYJhUdxqNodX0CJWHigCtUimu0cnW4wGR76aKOzqhEC7Mg1a_mqpb-yYm9pXM7yOf1QuQihTi-EwEjWt" />
                      </div>
                      <h3 className="font-h3 text-h3 text-on-surface">Celestial Radiance</h3>
                      <p className="font-label-caps text-[10px] text-tertiary">Signature Collection</p>
                    </div>
                  </th>
                  <th className="w-1/4 p-6 border-b border-neutral-100 align-top">
                    <div className="space-y-4">
                      <div className="aspect-square bg-surface-container overflow-hidden rounded">
                        <img alt="Ethereal Bloom Necklace" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASJa_4FcpRS_qMYnDSwkAMUmw_Aw6ARbgkB5ke-b1PWCdiYkkFKwb2_wu7CRLHcqfUE8SpbdzLQu2BlHYOheUtfLby3n26SxlPb1eD-Yqea1giluQegaainzzubLK5xJu_GRhohUdvAOrFR9zMspUsYUDoB7C6R2aSWWyDlmkbUV694tP7HfnUsLQedZdr-3LsDV_ngIBPrbF1TL4_ZER2VeVHuhQGN1Pd0EPytyYAo-JkiE79IG43yG8kOIQaVsdmR0fYTSjH8P-R" />
                      </div>
                      <h3 className="font-h3 text-h3 text-on-surface">Ethereal Bloom</h3>
                      <p className="font-label-caps text-[10px] text-tertiary">Spring Heritage</p>
                    </div>
                  </th>
                  <th className="w-1/4 p-6 border-b border-neutral-100 align-top">
                    <div className="space-y-4">
                      <div className="aspect-square bg-surface-container overflow-hidden rounded relative">
                        <div className="absolute top-4 left-4 bg-primary text-white text-[8px] font-label-caps px-2 py-1 tracking-widest uppercase">Iconic</div>
                        <img alt="Nocturnal Solitaire" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCmAN4X9tE6GqLrbfFSKVqELqplMFSNpgmZc6Ao14nxphfP2TY8oKdCAvfZvoIZ2tNfJMotaLEZfxdXU1tfvCzS5kwXF-e9kH8sE3rYvRz0FoxIaBBoynzjo350asKgoCI-6iIQz0Wbg1N9atxfGvrXnGCLfmD-K6I3tQQrzaIXIRuFacg1fn_zpEqsIXVS9FCPvGAN0gWgGXoY3M0EO1k1Oo9Sz5E0_Yq-GjNh2sKETUeErJjvUmPPg8NVE_514Ql3tjs2qDTkEBW" />
                      </div>
                      <h3 className="font-h3 text-h3 text-on-surface">Nocturnal Solitaire</h3>
                      <p className="font-label-caps text-[10px] text-tertiary">Royal Archive</p>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {/* Price Row */}
                <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                  <td className="p-8 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Price</td>
                  <td className="p-8 text-center font-body-lg text-on-surface">$12,400</td>
                  <td className="p-8 text-center font-body-lg text-on-surface">$15,850</td>
                  <td className="p-8 text-center font-body-lg text-on-surface">$18,200</td>
                </tr>
                {/* Carat Weight Row */}
                <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                  <td className="p-8 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Carat Weight</td>
                  <td className="p-8 text-center font-body-md text-tertiary">1.25 CTW</td>
                  <td className="p-8 text-center font-body-md text-tertiary">1.50 CTW</td>
                  <td className="p-8 text-center font-body-md text-tertiary">2.10 CTW</td>
                </tr>
                {/* Material Row */}
                <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                  <td className="p-8 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Material</td>
                  <td className="p-8 text-center font-body-md text-tertiary">Platinum</td>
                  <td className="p-8 text-center font-body-md text-tertiary">18k Yellow Gold</td>
                  <td className="p-8 text-center font-body-md text-tertiary">18k White Gold</td>
                </tr>
                {/* Stone Type Row */}
                <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                  <td className="p-8 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Stone Type</td>
                  <td className="p-8 text-center font-body-md text-tertiary">D-IF Pear Cut</td>
                  <td className="p-8 text-center font-body-md text-tertiary">F-VS1 Brilliant Cut</td>
                  <td className="p-8 text-center font-body-md text-tertiary">E-VVS2 Round Brilliant</td>
                </tr>
                {/* Rating Row */}
                <tr className="group hover:bg-surface-container-low transition-colors duration-300">
                  <td className="p-8 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-[0.2em]">Rating</td>
                  <td className="p-8 text-center">
                    <div className="flex justify-center gap-1 text-yellow-600">
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    </div>
                    <p className="text-[10px] text-tertiary mt-2">48 Reviews</p>
                  </td>
                  <td className="p-8 text-center">
                    <div className="flex justify-center gap-1 text-yellow-600">
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]">star</span>
                    </div>
                    <p className="text-[10px] text-tertiary mt-2">32 Reviews</p>
                  </td>
                  <td className="p-8 text-center">
                    <div className="flex justify-center gap-1 text-yellow-600">
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                    </div>
                    <p className="text-[10px] text-tertiary mt-2">124 Reviews</p>
                  </td>
                </tr>
                {/* Actions Row */}
                <tr>
                  <td className="p-8"></td>
                  <td className="p-8">
                    <button className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-4 px-6 hover:bg-primary transition-all duration-300 shadow-sm active:scale-[0.98]">
                      ADD TO BAG
                    </button>
                    <button className="w-full mt-4 border border-outline-variant text-on-surface font-label-caps text-[10px] py-3 hover:bg-surface-container transition-colors">
                      QUICK VIEW
                    </button>
                  </td>
                  <td className="p-8">
                    <button className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-4 px-6 hover:bg-primary transition-all duration-300 shadow-sm active:scale-[0.98]">
                      ADD TO BAG
                    </button>
                    <button className="w-full mt-4 border border-outline-variant text-on-surface font-label-caps text-[10px] py-3 hover:bg-surface-container transition-colors">
                      QUICK VIEW
                    </button>
                  </td>
                  <td className="p-8">
                    <button className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-4 px-6 hover:bg-primary transition-all duration-300 shadow-sm active:scale-[0.98]">
                      ADD TO BAG
                    </button>
                    <button className="w-full mt-4 border border-outline-variant text-on-surface font-label-caps text-[10px] py-3 hover:bg-surface-container transition-colors">
                      QUICK VIEW
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop mt-section-gap py-16 border-y border-neutral-100 text-center">
          <h2 className="font-h2 text-h2 mb-4 italic">The Aura & Gilded Circular</h2>
          <p className="font-body-md text-tertiary max-w-xl mx-auto mb-8">Receive exclusive invitations to private viewings and new collection debuts.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center max-w-md mx-auto">
            <input type="email" placeholder="ENTER YOUR EMAIL" className="flex-1 bg-transparent border-b border-outline-variant focus:border-primary-container outline-none font-label-caps text-[10px] px-2 py-3 transition-colors" />
            <button className="font-label-caps text-label-caps text-primary border-b border-primary pb-1 hover:text-on-secondary-container transition-colors">SUBSCRIBE</button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
