import Header from '@/components/Header';

export default function Cart() {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="mb-12 text-center">
          <h1 className="font-h1 text-h1 mb-4">Your Selection</h1>
          <p className="font-label-caps text-label-caps text-stone-500 uppercase">Complimentary Shipping & Returns on All Orders</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <div className="border-b border-stone-200 pb-4 mb-4 grid grid-cols-12 text-stone-400 font-label-caps text-[10px] tracking-[0.2em] uppercase">
              <div className="col-span-6">Product Details</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-4 text-right">Total</div>
            </div>

            <div className="space-y-12">
              <div className="grid grid-cols-12 items-center gap-4 group">
                <div className="col-span-6 flex items-center gap-6">
                  <div className="w-32 h-32 bg-stone-100 flex-shrink-0 overflow-hidden">
                    <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM_PZRZCZlk543Eee6xa1zkN3vI-O8zYzLdxdkxt_fXVlMXemmxSx87NpeYPsg1EZ3e2Dv9Pc_jDwOR28F6svPLGT_ej_xhYKbYob2S3yKgmEMoN4mnmpoMv6MYWNeWXMkAfYLbJgqfaq5BMzB1ghULyx_Sv2KjcilMgvxfR2hRx3oDv8t_3mbMDlIxz7TBK2ASDjYyjms-OE8j6ozPp-lcbU2r6AgBg44UpT1BTJY41NFMjinux0wUrYbwipOw0q8O76wU62UOSQx" alt="Solstice Diamond Ring"/>
                  </div>
                  <div className="space-y-1">
                    <p className="font-label-caps text-label-caps text-amber-600">High Jewelry</p>
                    <h3 className="font-h3 text-h3 text-lg">Solstice Diamond Ring</h3>
                    <p className="text-stone-500 text-xs font-light">18k Yellow Gold, 2.5ct Pear Cut</p>
                    <button className="text-stone-400 text-[10px] underline underline-offset-4 hover:text-stone-900 transition-colors pt-2 uppercase tracking-widest">Remove</button>
                  </div>
                </div>
                <div className="col-span-2 flex justify-center">
                  <div className="flex items-center border border-stone-200 px-3 py-1">
                    <button className="text-stone-400 hover:text-stone-900 font-light">−</button>
                    <span className="px-4 text-sm font-light">1</span>
                    <button className="text-stone-400 hover:text-stone-900 font-light">+</button>
                  </div>
                </div>
                <div className="col-span-4 text-right">
                  <p className="font-serif text-lg tracking-wide">$12,400.00</p>
                </div>
              </div>

              <div className="grid grid-cols-12 items-center gap-4 group">
                <div className="col-span-6 flex items-center gap-6">
                  <div className="w-32 h-32 bg-stone-100 flex-shrink-0 overflow-hidden">
                    <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhO-SpDHFhKtsh6Pu1WAtc5_4yr8UwFFbs135KMv1DACFgPMR8Feu7_QPNPe6UK13rxz9-rq8BsD1_bfUmzu9s0EnJT87NxU6mKt8h-6NKLczmrc32UarIgNoSgccIGVQGQGiGTP0HAb8nCG-UBNWis3LexMJJ4KPiPiNPlMtMugXBZbMxrx2ilkHB3cxPQJuAbMf2PT3Vmi4RBFtiGTDik6hwYk12nkMwR723u0hMnhYTU3Q1bwdyEdCRR_4doix8ATsjkigMjznU" alt="Elysian Pearl Necklace"/>
                  </div>
                  <div className="space-y-1">
                    <p className="font-label-caps text-label-caps text-amber-600">Heritage</p>
                    <h3 className="font-h3 text-h3 text-lg">Elysian Pearl Necklace</h3>
                    <p className="text-stone-500 text-xs font-light">Akoya Pearls, Signature Gold Clasp</p>
                    <button className="text-stone-400 text-[10px] underline underline-offset-4 hover:text-stone-900 transition-colors pt-2 uppercase tracking-widest">Remove</button>
                  </div>
                </div>
                <div className="col-span-2 flex justify-center">
                  <div className="flex items-center border border-stone-200 px-3 py-1">
                    <button className="text-stone-400 hover:text-stone-900 font-light">−</button>
                    <span className="px-4 text-sm font-light">1</span>
                    <button className="text-stone-400 hover:text-stone-900 font-light">+</button>
                  </div>
                </div>
                <div className="col-span-4 text-right">
                  <p className="font-serif text-lg tracking-wide">$4,850.00</p>
                </div>
              </div>
            </div>

            <div className="mt-20 p-8 bg-stone-50/50 border border-stone-100 rounded-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-amber-600">featured_seasonal_and_gifts</span>
                <h4 className="font-label-caps text-label-caps uppercase text-stone-800">The Art of Gifting</h4>
              </div>
              <p className="text-stone-500 text-xs mb-6 font-light max-w-md">Every order arrives in our signature leather-bound presentation box, hand-tied with silk ribbon. Include a personalized message below.</p>
              <div className="relative">
                <textarea className="w-full bg-white border border-stone-200 focus:border-amber-600 focus:ring-0 text-sm p-4 tracking-wide placeholder:text-stone-300 resize-none font-serif italic" placeholder="YOUR HANDWRITTEN MESSAGE (OPTIONAL)" rows={4}></textarea>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-white p-8 border border-stone-100 shadow-sm sticky top-32">
              <h2 className="font-h2 text-h2 text-xl mb-8 border-b border-stone-100 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-stone-500 text-sm uppercase tracking-wider">
                  <span>Subtotal</span>
                  <span className="text-stone-900">$17,250.00</span>
                </div>
                <div className="flex justify-between text-stone-500 text-sm uppercase tracking-wider">
                  <span>Shipping</span>
                  <span className="text-stone-900 italic">Complimentary</span>
                </div>
                <div className="flex justify-between text-stone-500 text-sm uppercase tracking-wider">
                  <span>Tax</span>
                  <span className="text-stone-900">$1,380.00</span>
                </div>
              </div>

              <div className="border-t border-stone-200 pt-6 mb-10">
                <div className="flex justify-between items-baseline">
                  <span className="font-label-caps text-label-caps uppercase text-stone-400">Estimated Total</span>
                  <span className="font-serif text-2xl text-stone-900 tracking-wide">$18,630.00</span>
                </div>
              </div>

              <a href="/checkout" className="block text-center w-full bg-primary-container text-on-primary-container py-5 px-8 font-label-caps text-label-caps uppercase tracking-[0.2em] hover:bg-amber-600 transition-colors duration-300 active:scale-[0.98]">
                Proceed to Checkout
              </a>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-[10px] text-stone-400 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  Authenticity Guaranteed
                </div>
                <div className="flex items-center gap-3 text-[10px] text-stone-400 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  Secure Transaction
                </div>
                <div className="flex items-center gap-3 text-[10px] text-stone-400 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">local_shipping</span>
                  White-Glove Delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="bg-stone-50 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 w-full mt-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-7xl mx-auto">
          <div className="space-y-6">
            <div className="text-xl font-display-xl tracking-[0.15em] text-stone-800 dark:text-stone-200 uppercase">
              AURA & GILDED
            </div>
            <p className="text-stone-500 dark:text-stone-400 text-xs leading-relaxed font-light">
              Redefining luxury through timeless craftsmanship and heritage design since 1924.
            </p>
          </div>
          <div className="space-y-4">
            <h5 className="font-label-caps text-xs tracking-widest uppercase text-amber-600 dark:text-amber-500 mb-6">The Maison</h5>
            <ul className="space-y-3 font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400">
              <li><a href="#" className="hover:text-amber-600 transition-colors duration-300">Our Story</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors duration-300">Craftsmanship</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors duration-300">Sustainability</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors duration-300">Store Locator</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-label-caps text-xs tracking-widest uppercase text-amber-600 dark:text-amber-500 mb-6">Care & Service</h5>
            <ul className="space-y-3 font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400">
              <li><a href="/book-appointment" className="hover:text-amber-600 transition-colors duration-300">Book an Appointment</a></li>
              <li><a href="/returns" className="hover:text-amber-600 transition-colors duration-300">Shipping & Returns</a></li>
              <li><a href="/size-guide" className="hover:text-amber-600 transition-colors duration-300">Size Guide</a></li>
              <li><a href="#" className="hover:text-amber-600 transition-colors duration-300">Contact Us</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h5 className="font-label-caps text-xs tracking-widest uppercase text-amber-600 dark:text-amber-500 mb-6">Newsletter</h5>
            <p className="text-stone-500 dark:text-stone-400 text-[10px] uppercase tracking-widest">Join our inner circle for exclusive previews.</p>
            <div className="flex border-b border-stone-300 dark:border-stone-700 py-2">
              <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent border-none focus:ring-0 text-[10px] tracking-widest w-full"/>
              <button className="text-stone-400 hover:text-stone-900 transition-colors"><span className="material-symbols-outlined text-sm">arrow_forward</span></button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-12 py-8 border-t border-stone-200 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400">
            © 2024 AURA & GILDED HOUSE OF FINE JEWELRY.
          </p>
          <div className="flex gap-8 font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400">
            <a href="#" className="hover:text-amber-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  );
}
