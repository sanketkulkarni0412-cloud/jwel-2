export default function Checkout() {
  return (
    <>
      {/* Simplified Header for Checkout */}
      <header className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="flex justify-between items-center px-12 py-6 max-w-[1920px] mx-auto">
          <div className="flex items-center space-x-4">
            <a href="/cart" className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-stone-600 cursor-pointer">arrow_back</span>
              <span className="font-label-caps text-label-caps text-stone-500 uppercase">Return to Cart</span>
            </a>
          </div>
          <h1 className="text-2xl font-display-xl tracking-[0.2em] text-stone-900 uppercase">AURA & GILDED</h1>
          <div className="flex items-center gap-6">
            <span className="material-symbols-outlined text-stone-900">lock</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Checkout Process (Steps) */}
          <div className="lg:col-span-7">
            {/* Step Indicator */}
            <nav className="flex items-center justify-start gap-12 mb-16">
              <div className="flex items-center gap-2 border-b-2 border-primary pb-2 text-primary">
                <span className="font-label-caps text-label-caps uppercase">01 Shipping</span>
              </div>
              <div className="flex items-center gap-2 pb-2 text-stone-500 opacity-50">
                <span className="font-label-caps text-label-caps uppercase">02 Payment</span>
              </div>
              <div className="flex items-center gap-2 pb-2 text-stone-500 opacity-50">
                <span className="font-label-caps text-label-caps uppercase">03 Review</span>
              </div>
            </nav>

            {/* Shipping Form Section */}
            <section className="space-y-12">
              <div>
                <h2 className="font-h2 text-h2 mb-8">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps uppercase text-stone-500">First Name</label>
                    <input className="w-full bg-transparent border-0 border-b border-stone-300 py-3 focus:ring-0 focus:border-primary px-0 transition-colors" placeholder="Julian" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps uppercase text-stone-500">Last Name</label>
                    <input className="w-full bg-transparent border-0 border-b border-stone-300 py-3 focus:ring-0 focus:border-primary px-0 transition-colors" placeholder="Beaufort" type="text" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="font-label-caps text-label-caps uppercase text-stone-500">Email Address</label>
                    <input className="w-full bg-transparent border-0 border-b border-stone-300 py-3 focus:ring-0 focus:border-primary px-0 transition-colors" placeholder="j.beaufort@maison.com" type="email" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="font-label-caps text-label-caps uppercase text-stone-500">Street Address</label>
                    <input className="w-full bg-transparent border-0 border-b border-stone-300 py-3 focus:ring-0 focus:border-primary px-0 transition-colors" placeholder="14 Place Vendôme" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps uppercase text-stone-500">City</label>
                    <input className="w-full bg-transparent border-0 border-b border-stone-300 py-3 focus:ring-0 focus:border-primary px-0 transition-colors" placeholder="Paris" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps uppercase text-stone-500">Postal Code</label>
                    <input className="w-full bg-transparent border-0 border-b border-stone-300 py-3 focus:ring-0 focus:border-primary px-0 transition-colors" placeholder="75001" type="text" />
                  </div>
                </div>
              </div>

              {/* Shipping Method */}
              <div>
                <h3 className="font-h3 text-h3 mb-6">Delivery Method</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-6 border border-stone-200 cursor-pointer hover:border-primary-container transition-colors group">
                    <div className="flex items-center gap-4">
                      <input defaultChecked className="text-primary focus:ring-primary h-4 w-4" name="shipping" type="radio" />
                      <div>
                        <p className="font-label-caps text-label-caps uppercase">White Glove Concierge</p>
                        <p className="text-stone-500 text-sm">Scheduled hand-delivery within 24 hours</p>
                      </div>
                    </div>
                    <span className="font-label-caps text-label-caps uppercase">Complimentary</span>
                  </label>
                  <label className="flex items-center justify-between p-6 border border-stone-200 cursor-pointer hover:border-primary-container transition-colors group">
                    <div className="flex items-center gap-4">
                      <input className="text-primary focus:ring-primary h-4 w-4" name="shipping" type="radio" />
                      <div>
                        <p className="font-label-caps text-label-caps uppercase">Secure Express</p>
                        <p className="text-stone-500 text-sm">Insured overnight priority</p>
                      </div>
                    </div>
                    <span className="font-label-caps text-label-caps uppercase">€45.00</span>
                  </label>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-8">
                <a href="/order-confirmation" className="block text-center w-full bg-primary-container text-on-primary-container py-5 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary transition-colors duration-300 shadow-lg shadow-primary-container/20">
                  Continue to Payment
                </a>
                <p className="text-center mt-6 text-stone-400 font-label-caps text-[10px] tracking-widest uppercase flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-xs">verified_user</span>
                  Encrypted 256-bit Secure Transaction
                </p>
              </div>
            </section>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5">
            <div className="bg-white p-10 border border-stone-100 shadow-sm sticky top-32">
              <h3 className="font-h3 text-h3 mb-8 pb-4 border-b border-stone-100 uppercase tracking-tight">Your Selection</h3>
              
              {/* Items */}
              <div className="space-y-8 mb-10">
                <div className="flex gap-6">
                  <div className="w-24 h-24 bg-stone-50 flex-shrink-0">
                    <img alt="Diamond necklace" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8qB1o5ZOnLcKi3ClI9RDK9GbJBArx8S8XfsmU2CVWR6vqe1jF8Lk5GVQ-TupnO2lsKYq5J1PE1j8PclXhR5yPEKYdujOj1k0i6Qxk2sTmpyuSJM9LQrpv2gjiZyFs3jeZflR464wyaIM0EV7gAAxR_gLSH1xvtnRiw3dQGet80jAJEbcWbex_UsitZlMJLIG6nsD3RvveYy7xbFOxlykrHA7NAkzeKAWXNyH-F_f_0VCFtX8jXo7AtJnQIusLOjkJS1z45ytj5f0P" />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-label-caps text-label-caps uppercase tracking-wider text-stone-900">Aurum Eternity Necklace</h4>
                      <p className="text-xs text-stone-500 mt-1 uppercase">18k White Gold | 2.5ct VVS1</p>
                    </div>
                    <p className="font-body-md text-stone-900">€12,400.00</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-24 h-24 bg-stone-50 flex-shrink-0">
                    <img alt="Gold ring" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaU5htez4ui0qpv7Ipg56aYrt9KKPdTR8URdSuf63QJ7CEFXGxCHOSaByEKyYPGdLQJkdGjA9Uxe--afmtVLotHGDO0SYxYwyWBesedayOjj7AjpSga1C04pOtruOtJtMj-sV_KGV0PJdBXTnb9ZVLyjsoVkuedncMgXiobnTa2mQcQdd2NF4QYx6-QPzgCuvYS3SVl64N6ZTDieEmnsHK0bv_Ih9kNgGKylDRHXO24mRIa54Blz5-lprgaGX5hAhMjoANUR4eNqSc" />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h4 className="font-label-caps text-label-caps uppercase tracking-wider text-stone-900">Liquid Gold Band</h4>
                      <p className="text-xs text-stone-500 mt-1 uppercase">24k Sculptural Gold | Size 54</p>
                    </div>
                    <p className="font-body-md text-stone-900">€2,850.00</p>
                  </div>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-4 pt-8 border-t border-stone-100">
                <div className="flex justify-between font-label-caps text-label-caps uppercase text-stone-500">
                  <span>Subtotal</span>
                  <span>€15,250.00</span>
                </div>
                <div className="flex justify-between font-label-caps text-label-caps uppercase text-stone-500">
                  <span>Shipping</span>
                  <span className="text-primary">Complimentary</span>
                </div>
                <div className="flex justify-between font-label-caps text-label-caps uppercase text-stone-500">
                  <span>Taxes (Included)</span>
                  <span>€2,450.00</span>
                </div>
                <div className="flex justify-between pt-4 mt-4 border-t border-stone-900">
                  <span className="font-h3 text-h3 uppercase">Total</span>
                  <span className="font-h3 text-h3">€15,250.00</span>
                </div>
              </div>

              {/* Perks */}
              <div className="mt-12 space-y-4">
                <div className="flex items-center gap-4 text-stone-600">
                  <span className="material-symbols-outlined text-stone-400">workspace_premium</span>
                  <span className="text-xs uppercase tracking-widest font-label-caps">Certificate of Authenticity</span>
                </div>
                <div className="flex items-center gap-4 text-stone-600">
                  <span className="material-symbols-outlined text-stone-400">card_giftcard</span>
                  <span className="text-xs uppercase tracking-widest font-label-caps">Signature Maison Packaging</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Simplified Footer for Transactional Integrity */}
      <footer className="w-full mt-24 bg-stone-50 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-12 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-label-caps text-[10px] tracking-widest uppercase text-stone-500">© 2024 AURA & GILDED HOUSE OF FINE JEWELRY.</p>
          <div className="flex gap-8">
            <a href="#" className="font-label-caps text-[10px] tracking-widest uppercase text-stone-500 hover:text-primary transition-colors">Care & Service</a>
            <a href="#" className="font-label-caps text-[10px] tracking-widest uppercase text-stone-500 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="font-label-caps text-[10px] tracking-widest uppercase text-stone-500 hover:text-primary transition-colors">Terms of Sale</a>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-stone-300">contactless</span>
            <span className="material-symbols-outlined text-stone-300">credit_card</span>
            <span className="material-symbols-outlined text-stone-300">account_balance_wallet</span>
          </div>
        </div>
      </footer>
    </>
  );
}
