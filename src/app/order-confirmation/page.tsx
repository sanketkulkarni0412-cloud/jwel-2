import Header from '@/components/Header';

export default function OrderConfirmation() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-24 px-6 md:px-margin-desktop max-w-container-max mx-auto min-h-screen">
        {/* Confirmation Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-block p-4 mb-8 bg-surface-container-low rounded-full">
            <span className="material-symbols-outlined text-primary text-4xl" style={{fontVariationSettings: "'FILL' 0"}}>check_circle</span>
          </div>
          <p className="font-label-caps text-label-caps text-primary mb-4">Order Confirmed</p>
          <h1 className="font-h1 text-h1 text-on-surface mb-6">Your piece of heritage is on its way</h1>
          <p className="font-body-lg text-body-lg text-tertiary max-w-2xl mx-auto">Thank you for choosing Aura & Gilded. Your order is being prepared by our master artisans with the utmost care and precision.</p>
        </div>

        {/* Asymmetric Bento-style Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Order Summary & Tracking */}
          <div className="lg:col-span-7 space-y-8">
            {/* Order Card */}
            <div className="bg-white border border-outline-variant p-8 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-neutral-100 pb-6">
                <div>
                  <h2 className="font-h3 text-h3 text-on-surface mb-1">Order #AG-8294710</h2>
                  <p className="text-tertiary font-body-md">Placed on October 24, 2024</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <p className="font-label-caps text-label-caps text-neutral-400 mb-1">Estimated Delivery</p>
                  <p className="font-body-lg text-body-lg text-on-surface font-medium italic">October 28 - October 30, 2024</p>
                </div>
              </div>

              {/* Purchased Item */}
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-48 aspect-square bg-surface-container overflow-hidden">
                  <img alt="High-end diamond necklace" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnLxuiF18d9YFIYpW4pvP_UzOPf9ffAMCxWRcKgv_a6ptvZBzv2dcbWcSlZwliGVzo-L5tgblWfknP4CQ7wHseRgOG4NeIxfwZtA-7ZGkDjdSFH1u-GjjTSZlqINmjWAtKQ_j1shMq2jfWhRKAbbPow57txNvW59PehXt5DnfS4W-GwzIzVpyjPMGoRJClllCObFzderHY_92bgQmu-m5DjJHX7_kYINubrGaNBgj-rtIOlh142RdObdXkRWo1iWE2ODXynUD352gI" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-h3 text-h3 text-on-surface mb-2">The Constellation Necklace</h3>
                  <p className="text-tertiary font-body-md mb-4">18k Yellow Gold, 2.5ct Ethically Sourced Diamonds</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <span className="font-label-caps text-[10px] px-3 py-1 border border-outline-variant uppercase tracking-widest">Gift Wrapped</span>
                    <span className="font-label-caps text-[10px] px-3 py-1 border border-outline-variant uppercase tracking-widest">Insured Shipping</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-h3 text-h3 text-on-surface">$12,500.00</p>
                </div>
              </div>
            </div>

            {/* Delivery Status Timeline (Subtle Minimalist) */}
            <div className="bg-surface-container-low p-8 border border-outline-variant/30">
              <h4 className="font-label-caps text-label-caps text-on-surface mb-8">Journey of your piece</h4>
              <div className="relative flex justify-between items-start">
                <div className="absolute top-4 left-0 w-full h-[1px] bg-outline-variant -z-10"></div>
                <div className="flex flex-col items-center text-center max-w-[80px]">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center mb-4 border-4 border-white">
                    <span className="material-symbols-outlined text-white text-xs">check</span>
                  </div>
                  <p className="font-label-caps text-[9px] text-on-surface">Ordered</p>
                </div>
                <div className="flex flex-col items-center text-center max-w-[80px]">
                  <div className="w-8 h-8 rounded-full bg-primary-fixed border border-primary flex items-center justify-center mb-4 border-4 border-white">
                    <span className="material-symbols-outlined text-primary text-xs">hourglass_empty</span>
                  </div>
                  <p className="font-label-caps text-[9px] text-on-surface">Crafting</p>
                </div>
                <div className="flex flex-col items-center text-center max-w-[80px]">
                  <div className="w-8 h-8 rounded-full bg-white border border-outline-variant flex items-center justify-center mb-4"></div>
                  <p className="font-label-caps text-[9px] text-neutral-400">Quality Control</p>
                </div>
                <div className="flex flex-col items-center text-center max-w-[80px]">
                  <div className="w-8 h-8 rounded-full bg-white border border-outline-variant flex items-center justify-center mb-4"></div>
                  <p className="font-label-caps text-[9px] text-neutral-400">Dispatch</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Shipping Details & Actions */}
          <div className="lg:col-span-5 space-y-8">
            {/* Details Card */}
            <div className="bg-white border border-outline-variant p-8 shadow-sm">
              <div className="space-y-8">
                <div>
                  <h4 className="font-label-caps text-label-caps text-neutral-400 mb-4 border-b border-neutral-100 pb-2">Delivery Address</h4>
                  <p className="font-h3 text-[20px] text-on-surface mb-1">Eleanor Harrington</p>
                  <address className="not-italic text-tertiary font-body-md leading-relaxed">
                    457 Bel Air Road<br />
                    Los Angeles, CA 90077<br />
                    United States
                  </address>
                </div>
                <div>
                  <h4 className="font-label-caps text-label-caps text-neutral-400 mb-4 border-b border-neutral-100 pb-2">Payment Method</h4>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">credit_card</span>
                    <p className="text-on-surface font-body-md">•••• •••• •••• 8812</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-label-caps text-label-caps text-neutral-400 mb-4 border-b border-neutral-100 pb-2">Pricing Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between font-body-md">
                      <span className="text-tertiary">Subtotal</span>
                      <span className="text-on-surface">$12,500.00</span>
                    </div>
                    <div className="flex justify-between font-body-md">
                      <span className="text-tertiary">White Glove Delivery</span>
                      <span className="text-on-surface">Complimentary</span>
                    </div>
                    <div className="flex justify-between font-body-md border-t border-neutral-100 pt-3">
                      <span className="font-label-caps text-on-surface">Total</span>
                      <span className="font-h3 text-h3 text-on-surface">$12,500.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-4">
              <a href="/collections" className="block w-full text-center py-5 bg-primary-container text-on-primary-container font-label-caps tracking-[0.2em] hover:bg-primary transition-all duration-300 shadow-sm">
                CONTINUE SHOPPING
              </a>
              <a href="/invoice" className="block w-full text-center py-5 border border-primary text-primary font-label-caps tracking-[0.2em] hover:bg-primary/5 transition-all duration-300">
                DOWNLOAD INVOICE
              </a>
              <p className="text-center font-body-md text-tertiary text-sm mt-6 italic">
                Questions about your order? <a href="#" className="text-primary underline underline-offset-4">Contact Private Client Services</a>
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Section: Care Heritage */}
        <div className="mt-section-gap grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-h2 text-h2 mb-6">The Aura Care Standard</h2>
            <p className="font-body-lg text-body-lg text-tertiary mb-8">Each Aura & Gilded creation is accompanied by a certificate of authenticity and a lifetime care commitment. Your piece has been recorded in our archives for future generations.</p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="material-symbols-outlined text-primary mb-3">verified</span>
                <h5 className="font-label-caps text-label-caps mb-2">Authenticated</h5>
                <p className="text-xs text-tertiary leading-relaxed">Certified ethical diamonds and 18k hallmark gold.</p>
              </div>
              <div>
                <span className="material-symbols-outlined text-primary mb-3">auto_awesome</span>
                <h5 className="font-label-caps text-label-caps mb-2">Lifetime Polish</h5>
                <p className="text-xs text-tertiary leading-relaxed">Complimentary professional cleaning at any boutique.</p>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 aspect-[4/5] bg-surface-variant relative overflow-hidden group">
            <img alt="Jewellery master artisan at work" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYg6Wuws1fJ0tbNFQiSujswx-xrGeQW13rrgLP6QxlJlgF-LGzv_4q-X1tK6zOCStPAbZKfLinMic9_rttYzxIJwcD5F0mYe9JNAseL3BvPpQCS-V-VHfWVkxUy0TaxZT5tV_-p1iNxuD3Tb3dOWF4tCnO8c0sRNA8imL02QOUenCeO5p2ce_oya5ySa5Q1ChYF5bHwzicdM49yhX_nfCnkrlQtLL1iokIgN5KopZ4Z64mVj3waLUqXRO-XPt3TCTldhyeq1VpikO4" />
            <div className="absolute inset-0 bg-primary/5"></div>
          </div>
        </div>
      </main>

      <footer className="w-full mt-auto bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 md:px-24 py-20 max-w-[1440px] mx-auto">
          <div className="col-span-1 md:col-span-1">
            <div className="text-lg font-serif tracking-widest text-neutral-800 dark:text-neutral-200 mb-6 uppercase">AURA & GILDED</div>
            <p className="font-serif text-[10px] tracking-widest uppercase text-neutral-500 mb-4">The art of fine jewellery, redefined for the modern heritage.</p>
          </div>
          <div className="space-y-4">
            <h6 className="font-serif text-[10px] tracking-widest uppercase text-yellow-600 dark:text-yellow-500 mb-6">Information</h6>
            <a href="#" className="block font-serif text-[10px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400 hover:text-yellow-600 underline underline-offset-4 transition-all duration-300">Sustainability</a>
            <a href="#" className="block font-serif text-[10px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400 hover:text-yellow-600 underline underline-offset-4 transition-all duration-300">Ethical Sourcing</a>
            <a href="#" className="block font-serif text-[10px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400 hover:text-yellow-600 underline underline-offset-4 transition-all duration-300">Care Guide</a>
          </div>
          <div className="space-y-4">
            <h6 className="font-serif text-[10px] tracking-widest uppercase text-yellow-600 dark:text-yellow-500 mb-6">Services</h6>
            <a href="/returns" className="block font-serif text-[10px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400 hover:text-yellow-600 underline underline-offset-4 transition-all duration-300">Shipping & Returns</a>
            <a href="#" className="block font-serif text-[10px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400 hover:text-yellow-600 underline underline-offset-4 transition-all duration-300">Privacy Policy</a>
            <a href="#" className="block font-serif text-[10px] tracking-widest uppercase text-neutral-500 dark:text-neutral-400 hover:text-yellow-600 underline underline-offset-4 transition-all duration-300">Bespoke Inquiries</a>
          </div>
          <div className="space-y-4">
            <h6 className="font-serif text-[10px] tracking-widest uppercase text-yellow-600 dark:text-yellow-500 mb-6">Newsletter</h6>
            <div className="flex border-b border-neutral-300 pb-2">
              <input type="email" placeholder="Email Address" className="bg-transparent border-none focus:ring-0 w-full font-serif text-[10px] tracking-widest uppercase placeholder:text-neutral-400" />
              <button className="font-serif text-[10px] tracking-widest text-neutral-800">JOIN</button>
            </div>
          </div>
        </div>
        <div className="px-12 md:px-24 py-8 border-t border-neutral-100 dark:border-neutral-800 text-center">
          <p className="font-serif text-[10px] tracking-widest uppercase text-neutral-400">© 2024 AURA & GILDED. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </>
  );
}
