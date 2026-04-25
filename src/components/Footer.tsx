import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full mt-24 bg-stone-50 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-xl font-display-xl tracking-[0.15em] text-stone-800 dark:text-stone-200 mb-6 uppercase">AURA & GILDED</h3>
          <p className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 leading-loose">
            Defining the pinnacle of high jewelry since 1924. Every piece is a testament to timeless elegance.
          </p>
        </div>
        <div>
          <h4 className="font-label-caps text-xs tracking-widest uppercase text-stone-900 dark:text-stone-100 font-semibold mb-6">The Maison</h4>
          <ul className="space-y-4">
            <li><Link href="/" className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors duration-300">Heritage</Link></li>
            <li><Link href="/" className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors duration-300">Craftsmanship</Link></li>
            <li><Link href="/" className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors duration-300">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-xs tracking-widest uppercase text-stone-900 dark:text-stone-100 font-semibold mb-6">Care & Service</h4>
          <ul className="space-y-4">
            <li><Link href="/book-appointment" className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors duration-300">Book Appointment</Link></li>
            <li><Link href="/returns" className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors duration-300">Shipping & Returns</Link></li>
            <li><Link href="/size-guide" className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400 hover:text-amber-600 transition-colors duration-300">Size Guide</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-xs tracking-widest uppercase text-stone-900 dark:text-stone-100 font-semibold mb-6">Newsletter</h4>
          <div className="relative">
            <input className="w-full bg-transparent border-b border-stone-300 py-2 focus:outline-none focus:border-amber-600 font-label-caps text-xs tracking-widest uppercase" placeholder="EMAIL ADDRESS" type="email" />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer">
              <span className="material-symbols-outlined text-stone-400 hover:text-amber-600 transition-colors">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
      <div className="px-12 py-8 border-t border-stone-200 dark:border-stone-800 text-center flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
        <p className="font-label-caps text-xs tracking-widest uppercase text-stone-500 dark:text-stone-400">© 2024 AURA & GILDED HOUSE OF FINE JEWELRY.</p>
        <div className="flex gap-6">
          <span className="material-symbols-outlined text-stone-400 cursor-pointer hover:text-primary transition-colors">language</span>
          <span className="material-symbols-outlined text-stone-400 cursor-pointer hover:text-primary transition-colors">share</span>
        </div>
      </div>
    </footer>
  );
}
