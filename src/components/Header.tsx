import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 w-full z-50 bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 shadow-sm dark:shadow-none">
      <div className="flex justify-between items-center px-12 py-6 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-2xl font-display-xl tracking-[0.2em] text-stone-900 dark:text-stone-100 uppercase">
            AURA & GILDED
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/collections" className="font-label-caps text-sm tracking-widest uppercase text-stone-600 dark:text-stone-400 hover:text-amber-600 transition-colors cursor-pointer active:scale-95">
              Collections
            </Link>
            <Link href="/collections" className="font-label-caps text-sm tracking-widest uppercase text-stone-600 dark:text-stone-400 hover:text-amber-600 transition-colors cursor-pointer active:scale-95">
              High Jewelry
            </Link>
            <Link href="/collections" className="font-label-caps text-sm tracking-widest uppercase text-stone-600 dark:text-stone-400 hover:text-amber-600 transition-colors cursor-pointer active:scale-95">
              Bridal
            </Link>
            <Link href="/collections" className="font-label-caps text-sm tracking-widest uppercase text-stone-600 dark:text-stone-400 hover:text-amber-600 transition-colors cursor-pointer active:scale-95">
              Bespoke
            </Link>
            <Link href="/collections" className="font-label-caps text-sm tracking-widest uppercase text-stone-600 dark:text-stone-400 hover:text-amber-600 transition-colors cursor-pointer active:scale-95">
              Heritage
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/search">
            <span className="material-symbols-outlined text-stone-600 cursor-pointer hover:opacity-70 transition-opacity duration-300">search</span>
          </Link>
          <Link href="/profile">
            <span className="material-symbols-outlined text-stone-600 cursor-pointer hover:opacity-70 transition-opacity duration-300">person</span>
          </Link>
          <Link href="/cart">
            <span className="material-symbols-outlined text-stone-600 cursor-pointer hover:opacity-70 transition-opacity duration-300">shopping_bag</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
