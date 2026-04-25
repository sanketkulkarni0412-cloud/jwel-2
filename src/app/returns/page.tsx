import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Returns() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Header */}
        <header className="relative h-[409px] min-h-[300px] flex flex-col items-center justify-end text-center px-6 pb-16 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img alt="Luxury jewelry display" className="w-full h-full object-cover opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZ46pSKn_tTGXTzWJQ08Wse7o7RRf-AmsDkV2XKOOR353gnRyPi3w-fPBWRQeAi-FkfDoBxaLNtP9vdfJGdOCB22M_X5N4LWVzLx8kRj7-9yD8BOeHvg4nlsycGLFbClYUBcGVl-i5DeCOYS0YDxJpOQazdnkUmyv4iftvGycsihUUts0HJfLIyHlcKCS6HL02FQ0dcASFD4uhQgdWcWlNcchLE_lWWLioE04-n20gvoFkS0MQLwygWAdh9BjdI-c67nScG4U6WGJ2" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface"></div>
          </div>
          <div className="relative z-10">
            <p className="font-label-caps text-primary tracking-[0.3em] mb-4">SERVICE & CARE</p>
            <h1 className="font-h1 text-h1 text-on-surface mb-4">Returns & Refunds</h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">Ensuring your absolute satisfaction with every piece of the Maison. Our commitment to excellence extends to our after-sales care.</p>
          </div>
        </header>

        {/* Content Canvas */}
        <div className="max-w-7xl mx-auto px-12 py-section-gap space-y-32">
          
          {/* Eligibility Bento Section */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
            <div className="lg:col-span-5 bg-white p-12 border border-stone-100 flex flex-col justify-center">
              <span className="material-symbols-outlined text-primary mb-6 text-4xl">verified</span>
              <h2 className="font-h2 text-h2 mb-6">Eligibility</h2>
              <p className="font-body-md text-on-surface-variant mb-8">Items must meet the following criteria to be eligible for a return or exchange within 30 days of delivery.</p>
              <ul className="space-y-4 font-body-md text-on-surface">
                <li className="flex items-start gap-4">
                  <span className="text-primary mt-1">/</span>
                  <span>Original unworn condition with no signs of wear or damage.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary mt-1">/</span>
                  <span>All security tags and protective films must remain intact and attached.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-primary mt-1">/</span>
                  <span>Inclusion of all original packaging, certificates of authenticity, and GIA reports.</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 relative group overflow-hidden">
              <img alt="Luxury packaging" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoxcUBjwl9i1bGdTEDF1HYue-c-PxipLPgPura9nF5yx2d17oUQNH7ox8DWPdf_-K2L89JFK0kPK3IzcouwjXE5Ljq01yGQxmhDvbZOUgI1jGuQegOCAW0YNYfR5g4L-2BVXx__yBzpLN8QxuXzjmQG1p-DuImTkhw4PdcmpYN3cdsRBJx5IHaHOkNOxnQT_TRs-pcYb_hTPytrlcXCqwX7JiAlcbMg0Y21tOtDzvYtHZdbZkfx9cxYvsWyfqw0IHYl6oDjONAWqq_F" />
              <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur px-6 py-4 border-l-4 border-primary shadow-xl">
                <p className="font-label-caps text-stone-500">EXCLUSION</p>
                <p className="font-serif italic">Bespoke and personalized engravings are final sale.</p>
              </div>
            </div>
          </section>

          {/* Return Process Step-by-Step */}
          <section>
            <div className="text-center mb-16">
              <h2 className="font-h2 text-h2 mb-4">The Return Journey</h2>
              <div className="w-24 h-px bg-primary mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <div className="w-12 h-12 flex items-center justify-center bg-secondary-fixed text-on-secondary-container text-xl font-serif">I</div>
                <h3 className="font-h3 text-h3">Initiate</h3>
                <p className="font-body-md text-on-surface-variant">Log into your account or contact our concierge to request a Return Authorization (RA) number.</p>
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 flex items-center justify-center bg-secondary-fixed text-on-secondary-container text-xl font-serif">II</div>
                <h3 className="font-h3 text-h3">Package</h3>
                <p className="font-body-md text-on-surface-variant">Securely place the item in its original Maison packaging and box. Affix the provided pre-paid label.</p>
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 flex items-center justify-center bg-secondary-fixed text-on-secondary-container text-xl font-serif">III</div>
                <h3 className="font-h3 text-h3">Dispatch</h3>
                <p className="font-body-md text-on-surface-variant">Schedule a complimentary collection with our courier or drop off at an authorized Maison boutique.</p>
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 flex items-center justify-center bg-secondary-fixed text-on-secondary-container text-xl font-serif">IV</div>
                <h3 className="font-h3 text-h3">Validation</h3>
                <p className="font-body-md text-on-surface-variant">Upon receipt, our master jewelers will inspect the piece within 48 hours for quality assurance.</p>
              </div>
            </div>
          </section>

          {/* Refund Timeline Table Section */}
          <section className="bg-stone-50 p-12 border border-stone-200">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-h2 text-h2 text-center mb-12">Refund Timelines</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-primary/20">
                    <tr>
                      <th className="py-6 font-label-caps text-stone-500">PAYMENT METHOD</th>
                      <th className="py-6 font-label-caps text-stone-500">PROCESSING WINDOW</th>
                      <th className="py-6 font-label-caps text-stone-500">FUNDS AVAILABLE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    <tr className="hover:bg-white/50 transition-colors">
                      <td className="py-8 font-serif">Credit & Debit Cards</td>
                      <td className="py-8 font-body-md">3-5 Business Days</td>
                      <td className="py-8 font-body-md italic text-stone-500">Subject to your bank</td>
                    </tr>
                    <tr className="hover:bg-white/50 transition-colors">
                      <td className="py-8 font-serif">Bank Transfer</td>
                      <td className="py-8 font-body-md">7-10 Business Days</td>
                      <td className="py-8 font-body-md italic text-stone-500">Global Processing</td>
                    </tr>
                    <tr className="hover:bg-white/50 transition-colors">
                      <td className="py-8 font-serif">Boutique Credit</td>
                      <td className="py-8 font-body-md">Immediate</td>
                      <td className="py-8 font-body-md italic text-stone-500">Maison Digital Wallet</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-12 text-center">
                <p className="text-xs text-stone-400 font-label-caps">ALL REFUNDS ARE ISSUED TO THE ORIGINAL FORM OF PAYMENT ONLY.</p>
              </div>
            </div>
          </section>

          {/* Important Conditions & FAQ */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div>
              <h2 className="font-h2 text-h2 mb-8">Master Jeweler's Conditions</h2>
              <div className="space-y-8">
                <div className="group border-l-2 border-stone-200 pl-6 py-2 hover:border-primary transition-colors">
                  <p className="font-label-caps text-primary mb-2">PACKAGING</p>
                  <p className="font-body-md text-on-surface-variant">Every item must be returned in its original, pristine outer box and inner velvet case. Loss of certificates of authenticity may result in a restocking fee of $250.</p>
                </div>
                <div className="group border-l-2 border-stone-200 pl-6 py-2 hover:border-primary transition-colors">
                  <p className="font-label-caps text-primary mb-2">HYGIENE & SAFETY</p>
                  <p className="font-body-md text-on-surface-variant">Due to hygiene standards, earrings must be returned with the original vacuum seal unbroken. Any broken seals will render the item ineligible for return.</p>
                </div>
                <div className="group border-l-2 border-stone-200 pl-6 py-2 hover:border-primary transition-colors">
                  <p className="font-label-caps text-primary mb-2">GLOBAL RETURNS</p>
                  <p className="font-body-md text-on-surface-variant">International returns may be subject to customs duties and taxes which are non-refundable by AURA & GILDED.</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-h2 text-h2 mb-8">Common Inquiries</h2>
              <div className="space-y-4">
                <details className="group bg-white border border-stone-100 open:shadow-lg transition-all duration-300">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <span className="font-serif text-lg">Can I return an item to a physical store?</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 text-on-surface-variant font-body-md">
                    Yes, items purchased online can be returned to any AURA & GILDED flagship boutique. Please ensure you bring the original dispatch note and the credit card used for the transaction.
                  </div>
                </details>
                <details className="group bg-white border border-stone-100 open:shadow-lg transition-all duration-300">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <span className="font-serif text-lg">Is the return shipping free?</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 text-on-surface-variant font-body-md">
                    AURA & GILDED provides complimentary insured return shipping for all orders within the first 30 days of delivery.
                  </div>
                </details>
                <details className="group bg-white border border-stone-100 open:shadow-lg transition-all duration-300">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <span className="font-serif text-lg">What if my piece arrives damaged?</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                  </summary>
                  <div className="px-6 pb-6 text-on-surface-variant font-body-md">
                    In the rare event of damage during transit, please contact our Concierge Service within 24 hours of delivery with photographic evidence to arrange an immediate replacement.
                  </div>
                </details>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center py-20 border-y border-stone-200">
            <h2 className="font-display-xl text-display-xl mb-8">Need Assistance?</h2>
            <p className="font-body-lg mb-12 max-w-xl mx-auto text-on-surface-variant">Our personal consultants are available to guide you through the return process or help you find a more suitable piece.</p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <button className="bg-primary-container text-on-primary px-12 py-5 font-label-caps tracking-widest hover:bg-primary transition-all active:scale-95 shadow-lg">
                CONTACT CONCIERGE
              </button>
              <button className="border border-primary text-primary px-12 py-5 font-label-caps tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95">
                START A RETURN
              </button>
            </div>
          </section>
          
        </div>
      </main>
      <Footer />
    </>
  );
}
