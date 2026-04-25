import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Search() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-24 max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Search Header */}
        <header className="mb-16 text-center max-w-2xl mx-auto">
          <p className="font-label-caps text-label-caps text-primary tracking-[0.3em] mb-4">SEARCH RESULTS FOR</p>
          <h1 className="font-h1 text-h1 text-on-background italic mb-2">"Diamond Necklace"</h1>
          <p className="font-body-md text-neutral-500 italic">6 exquisite pieces discovered</p>
        </header>

        {/* Layout Wrapper */}
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              <h2 className="font-label-caps text-label-caps tracking-[0.2em] text-on-background border-b border-outline-variant pb-4">REFINE YOUR SEARCH</h2>
              
              {/* Active Filters UI */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 bg-surface-container text-[10px] font-label-caps tracking-wider border border-outline-variant">
                    18K GOLD
                    <button className="ml-2 leading-none hover:text-primary"><span className="material-symbols-outlined text-[14px]">close</span></button>
                  </span>
                  <span className="inline-flex items-center px-3 py-1 bg-surface-container text-[10px] font-label-caps tracking-wider border border-outline-variant">
                    ETERNAL FLAME
                    <button className="ml-2 leading-none hover:text-primary"><span className="material-symbols-outlined text-[14px]">close</span></button>
                  </span>
                </div>
                <button className="text-[10px] font-label-caps text-primary underline underline-offset-4 tracking-widest uppercase hover:text-on-secondary-container transition-colors">Clear All</button>
              </div>

              {/* Material Filter */}
              <div className="space-y-4">
                <h3 className="font-label-caps text-[11px] tracking-widest text-neutral-400">MATERIAL</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors">
                      <div className="w-2 h-2 bg-primary"></div>
                    </div>
                    <span className="font-label-caps text-[11px] tracking-widest group-hover:text-primary">18K Yellow Gold</span>
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors"></div>
                    <span className="font-label-caps text-[11px] tracking-widest group-hover:text-primary">Platinum</span>
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors"></div>
                    <span className="font-label-caps text-[11px] tracking-widest group-hover:text-primary">Rose Gold</span>
                  </li>
                </ul>
              </div>

              {/* Price Filter */}
              <div className="space-y-4">
                <h3 className="font-label-caps text-[11px] tracking-widest text-neutral-400">PRICE RANGE</h3>
                <div className="space-y-2">
                  <input type="range" className="w-full accent-primary bg-outline-variant h-px appearance-none cursor-pointer" />
                  <div className="flex justify-between text-[10px] font-label-caps tracking-widest text-on-surface-variant">
                    <span>$2,500</span>
                    <span>$50,000+</span>
                  </div>
                </div>
              </div>

              {/* Collection Filter */}
              <div className="space-y-4">
                <h3 className="font-label-caps text-[11px] tracking-widest text-neutral-400">COLLECTION</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors">
                      <div className="w-2 h-2 bg-primary"></div>
                    </div>
                    <span className="font-label-caps text-[11px] tracking-widest group-hover:text-primary">Eternal Flame</span>
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors"></div>
                    <span className="font-label-caps text-[11px] tracking-widest group-hover:text-primary">Celestial Path</span>
                  </li>
                  <li className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors"></div>
                    <span className="font-label-caps text-[11px] tracking-widest group-hover:text-primary">Heritage</span>
                  </li>
                </ul>
              </div>

            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-12">
              
              {/* Product Card 1 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden flex items-center justify-center">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClWoKUfyTv_my6QohK_dfEpfjy00Ij5vx-RGqgT59BcZhYB6KZW-SgdMyABhfRYLYliLAG22DJtVWcebxvj5KchtbZb_UlfN4uN7avtkBlrLUpjQUmkMeaCppu-L_Z46QpIcCl12AJ7idsbwN-EUkkbUA_XfHTvq6HV03sNxSgTF_tRTkuTtzDTmTUccxkJfVpGJAF8ir-suN2Y39YHKxMyI4F-IMYfdtQKFmYMWOt9CjMml-5kCHC-J-b1eLEdNeer6j-BWBOa5gI" alt="Solitaire Marquise Pendant" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary px-6 py-2 text-white font-label-caps text-[10px] tracking-widest hover:bg-on-secondary-container transition-colors">QUICK VIEW</button>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="font-label-caps text-[10px] text-primary tracking-[0.2em]">ETERNAL FLAME</p>
                  <h3 className="font-h3 text-body-lg text-on-background group-hover:text-primary transition-colors">Solitaire Marquise Pendant</h3>
                  <p className="font-body-md text-neutral-500">$12,400</p>
                </div>
              </div>

              {/* Product Card 2 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden flex items-center justify-center">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWJ6AVtDkLV62nTz-D7alEvBGSaUWin_kLbXREflFTNfT2VWSnJadXWuybQbQXt_V_dbShkjMh5efLdTouFtHmKBPxqC53IrUp1yWv01Q5Mx5BSBm73FVpASEj8iocORH1Wc73F7AMCGQpqlbkVY3ZEZ34RCbZY6wOKNsx6RGRXmbGwQb0F8y0S3aIi9xJnYNMc0u2g-bc78JWz61DPP7Rs6YeF3gfz-QmaAUGoHxIcg0PE7g5YIM17E55cJIZ_1rNh5t6XOEVMLnK" alt="Cascading Tapered Baguettes" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary px-6 py-2 text-white font-label-caps text-[10px] tracking-widest hover:bg-on-secondary-container transition-colors">QUICK VIEW</button>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="font-label-caps text-[10px] text-primary tracking-[0.2em]">HERITAGE</p>
                  <h3 className="font-h3 text-body-lg text-on-background group-hover:text-primary transition-colors">Cascading Tapered Baguettes</h3>
                  <p className="font-body-md text-neutral-500">$28,900</p>
                </div>
              </div>

              {/* Product Card 3 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden flex items-center justify-center">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHCato0JxMfu1ogFOjH2SPmyq2Ia-KHK0wsIVl2qMBivbNgZ1nGzzctdYlFbYc1cG7RLeAWoJiHuDun9QRcssM2rVzxaXLOWqX8JmPfKzBmuB9XF5xr2E5lLAwAE45xbDVAsI1VGPAia3enewd5ZJKY63NHux-zY2z4ozSCjbN4py_uBU3uSioADI-zfLXzqbQzhQ5_m3S-RShfFvhawgo1NVt74GmDXAzNBEdkd661ZW8tvYJyrWbPmVmOmuu5jXSnHKo7qBE5jpZ" alt="Starlight Pear Drop" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary px-6 py-2 text-white font-label-caps text-[10px] tracking-widest hover:bg-on-secondary-container transition-colors">QUICK VIEW</button>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="font-label-caps text-[10px] text-primary tracking-[0.2em]">CELESTIAL PATH</p>
                  <h3 className="font-h3 text-body-lg text-on-background group-hover:text-primary transition-colors">Starlight Pear Drop</h3>
                  <p className="font-body-md text-neutral-500">$8,200</p>
                </div>
              </div>

              {/* Product Card 4 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden flex items-center justify-center">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArR1wU7SudBGXqOw9ECgSgLMaP0zJmo9mlMYsZilSjYX3Zir5tPty3mszFvntsVSJTddqvWTudhalR3vEjKjAD0CmNkvLg0FbTmC1maBfvtiSAn3UQGsUwXeyvfOxsxrrUoddjfP4xHhIJQ5pjU3Nc8ot0-l0TzjjqRW0bk4jYvhHVDTQAhbnlwROPmD7dz6JY7nr0lS6OSXYuaWGcdzXDYtfTN_x6QOSE15JqfUWGTWZCenpygizLU5vMVr8y8IurGjV0rsrWDlIw" alt="Infinite Aura Choker" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary px-6 py-2 text-white font-label-caps text-[10px] tracking-widest hover:bg-on-secondary-container transition-colors">QUICK VIEW</button>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="font-label-caps text-[10px] text-primary tracking-[0.2em]">HIGH JEWELLERY</p>
                  <h3 className="font-h3 text-body-lg text-on-background group-hover:text-primary transition-colors">Infinite Aura Choker</h3>
                  <p className="font-body-md text-neutral-500">$42,000</p>
                </div>
              </div>

              {/* Product Card 5 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden flex items-center justify-center">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBb7Ra3pC_NISUC-34octMlrYkSlEecQx0MYA5VX-P8fp9H_i8dNqrbSPvpi245oI0OsItv3dF-h0pBQUJn-lX0B5RfB9QDakfI8I-LFRKL2SCL1sluRAWrMvi6z-ctUipgHxNcODzi5SseSeGYzYJVxTUZxgKET897uC-7rTNY1sCa0P3vFim9Nzaz4urZgqkIfsyIhIe4hjWJsxYhkeESLzUyVVlY4C9QPKIdcFe7wYKPymUl6JWTWs51wGffUdq6Snndv3Rj_V8" alt="Bloom Diamond Lariat" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary px-6 py-2 text-white font-label-caps text-[10px] tracking-widest hover:bg-on-secondary-container transition-colors">QUICK VIEW</button>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="font-label-caps text-[10px] text-primary tracking-[0.2em]">ETERNAL FLAME</p>
                  <h3 className="font-h3 text-body-lg text-on-background group-hover:text-primary transition-colors">Bloom Diamond Lariat</h3>
                  <p className="font-body-md text-neutral-500">$15,600</p>
                </div>
              </div>

              {/* Product Card 6 */}
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden flex items-center justify-center">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU4C0WiDf_e9Z14FLPSSvUb3lO53HFhku1gchx7riVjuUFNTRgN83k-FMiC8PCXr5BysuezCg7QszgQ4LeeikCBDRwBYe1JkSsiorZObIjJ7UXLQu8OLRest_JzLUEtmu8HuoSTIZLmvQOAvFlGi9qJJmXzj67tRbLcIgFZFU5Z115ehFAAoFOosJkyfWZbY_L6pwDdsG-BFL52fStATYe41_GExJZSHauOzZlTFanZs6QsbFLWhxpGMHJIGfuY7CDx3jRKb4uRQKi" alt="Eclipse Geometric Circle" />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary px-6 py-2 text-white font-label-caps text-[10px] tracking-widest hover:bg-on-secondary-container transition-colors">QUICK VIEW</button>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="font-label-caps text-[10px] text-primary tracking-[0.2em]">CELESTIAL PATH</p>
                  <h3 className="font-h3 text-body-lg text-on-background group-hover:text-primary transition-colors">Eclipse Geometric Circle</h3>
                  <p className="font-body-md text-neutral-500">$9,450</p>
                </div>
              </div>

            </div>

            {/* Load More */}
            <div className="mt-20 text-center">
              <button className="group relative px-12 py-4 overflow-hidden border border-primary text-primary transition-all duration-300 hover:text-white">
                <span className="relative z-10 font-label-caps text-[12px] tracking-[0.3em]">REVEAL MORE PIECES</span>
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              </button>
            </div>
            
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
