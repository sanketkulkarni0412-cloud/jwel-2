import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SizeGuide() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-section-gap">
        {/* Hero Header */}
        <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center mb-24">
          <h1 className="font-h1 text-h1 text-on-background mb-6">Size Guide</h1>
          <p className="font-body-lg text-body-lg text-tertiary max-w-2xl mx-auto italic">
            Ensuring your piece fits perfectly is as important as the craftsmanship itself. Explore our comprehensive guide to finding your ideal measurement for rings and necklaces.
          </p>
        </header>

        {/* Navigation Tabs for the page */}
        <div className="flex justify-center mb-20 border-b border-outline-variant max-w-md mx-auto">
          <button className="px-8 py-4 font-label-caps text-label-caps border-b-2 border-primary text-on-background">RING SIZE</button>
          <button className="px-8 py-4 font-label-caps text-label-caps border-b-2 border-transparent text-tertiary hover:text-primary transition-colors">NECKLACE LENGTH</button>
        </div>

        {/* How To Measure Rings Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square bg-surface-container-low overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="close-up of elegant hand measuring finger with a delicate ribbon and ruler on a clean white marble background with soft daylight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfm-PObFb8cIKgVg4nVUtr7nY3DnuBSu8pEbw29lzD4znAcbxQqciXdFmJ1BuaArRsu-l2qGIKuc8EWJF_u_1Xgieb0GOmxh0n64r8cWXdNO8skjeOASp3V_DRZziBqLVeGEydPzhlTI8WDd1HJj70q8YAvydIbnRkaaH-7UJJyjCGBmDEarshsQOwHHRgVnPFc835AMy2xkbSEn_4ESa67EJOFvX-pHMtDF2DtGD8oHkMv4ThZJif-PrQgVCFoutkh10KLmZ-hftb" alt="Measure Finger"/>
              <div className="absolute inset-0 bg-black/5"></div>
            </div>
            <div className="space-y-12">
              <div>
                <span className="font-label-caps text-label-caps text-primary mb-4 block">STEP-BY-STEP</span>
                <h2 className="font-h2 text-h2 mb-8">How to Measure Your Finger</h2>
              </div>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <span className="font-display-xl text-h2 text-outline-variant leading-none">01</span>
                  <div>
                    <h3 className="font-h3 text-h3 mb-2">Use a String or Ribbon</h3>
                    <p className="font-body-md text-body-md text-tertiary">Wrap a piece of non-stretchy string or a thin strip of paper around the base of the finger you intend to wear the ring on.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <span className="font-display-xl text-h2 text-outline-variant leading-none">02</span>
                  <div>
                    <h3 className="font-h3 text-h3 mb-2">Mark the Intersection</h3>
                    <p className="font-body-md text-body-md text-tertiary">Use a pen to mark the exact point where the string overlaps to form a complete circle. Accuracy is paramount.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <span className="font-display-xl text-h2 text-outline-variant leading-none">03</span>
                  <div>
                    <h3 className="font-h3 text-h3 mb-2">Measure the Length</h3>
                    <p className="font-body-md text-body-md text-tertiary">Lay the string flat and measure the distance from the end to your mark in millimeters. This is your circumference.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ring Size Chart Section */}
        <section className="bg-surface-container-lowest py-24 border-y border-neutral-100">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16">
              <h2 className="font-h2 text-h2 mb-4">International Conversion Chart</h2>
              <p className="font-body-md text-body-md text-tertiary">Find your corresponding size across global standards.</p>
            </div>
            <div className="overflow-x-auto hide-scrollbar">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant">
                    <th className="py-6 px-4 text-left font-label-caps text-label-caps text-on-surface">Circumference (mm)</th>
                    <th className="py-6 px-4 text-left font-label-caps text-label-caps text-on-surface">Diameter (mm)</th>
                    <th className="py-6 px-4 text-left font-label-caps text-label-caps text-on-surface">US / Canada</th>
                    <th className="py-6 px-4 text-left font-label-caps text-label-caps text-on-surface">UK / Australia</th>
                    <th className="py-6 px-4 text-left font-label-caps text-label-caps text-on-surface">EU / Germany</th>
                  </tr>
                </thead>
                <tbody className="font-body-md text-body-md divide-y divide-neutral-100">
                  <tr>
                    <td className="py-6 px-4">49.3</td>
                    <td className="py-6 px-4">15.7</td>
                    <td className="py-6 px-4">5</td>
                    <td className="py-6 px-4">J 1/2</td>
                    <td className="py-6 px-4">49</td>
                  </tr>
                  <tr className="bg-surface-container-low">
                    <td className="py-6 px-4">51.9</td>
                    <td className="py-6 px-4">16.5</td>
                    <td className="py-6 px-4">6</td>
                    <td className="py-6 px-4">L 1/2</td>
                    <td className="py-6 px-4">52</td>
                  </tr>
                  <tr>
                    <td className="py-6 px-4">54.4</td>
                    <td className="py-6 px-4">17.3</td>
                    <td className="py-6 px-4">7</td>
                    <td className="py-6 px-4">N 1/2</td>
                    <td className="py-6 px-4">54</td>
                  </tr>
                  <tr className="bg-surface-container-low">
                    <td className="py-6 px-4">57.0</td>
                    <td className="py-6 px-4">18.1</td>
                    <td className="py-6 px-4">8</td>
                    <td className="py-6 px-4">P 1/2</td>
                    <td className="py-6 px-4">57</td>
                  </tr>
                  <tr>
                    <td className="py-6 px-4">59.5</td>
                    <td className="py-6 px-4">18.9</td>
                    <td className="py-6 px-4">9</td>
                    <td className="py-6 px-4">R 1/2</td>
                    <td className="py-6 px-4">59</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Necklace Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop my-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="font-h2 text-h2 mb-6">Necklace Lengths</h2>
              <p className="font-body-md text-body-md text-tertiary mb-8">Each length offers a distinct silhouette and aesthetic. Consider the neckline of your ensemble when choosing your piece.</p>
              <ul className="space-y-4 font-body-md text-body-md">
                <li className="flex justify-between border-b border-neutral-100 pb-2"><span>16" (40cm)</span> <span className="text-primary italic">Choker Style</span></li>
                <li className="flex justify-between border-b border-neutral-100 pb-2"><span>18" (45cm)</span> <span className="text-primary italic">Princess Style</span></li>
                <li className="flex justify-between border-b border-neutral-100 pb-2"><span>20" (50cm)</span> <span className="text-primary italic">Matinee Style</span></li>
                <li className="flex justify-between border-b border-neutral-100 pb-2"><span>24" (60cm)</span> <span className="text-primary italic">Opera Style</span></li>
              </ul>
            </div>
            <div className="md:col-span-2 relative aspect-[16/9] bg-neutral-100 overflow-hidden">
              <img className="w-full h-full object-cover" data-alt="minimalist silhouette of a woman's neck and shoulders showing different gold necklace lengths layered against a clean white studio background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3yLkFD8fTOO9Xnv__YOIlKIU8qrN-J8Ui5RdcgCZp4i0wxIu3P9nj-oSszH4bbRJBv8THCD05_OjnZxS0saSE2E3d-wGkLFCig5QPgoxtH4oLWMPIConpi8dtIUHOQs1AYBTbrjTaPKlici4rRnN-l4pQ0JhxRJ1tbKfSVEzgc6eBpGJuM4LQUiUI3T2mHOOm0U45I7UpI39O-sbP7IqRxNI5ule70lJwCaAGBfV1SUH99XbpcVsyUBLBZ-fm6ElfMA65o2i8lnZN" alt="Necklace Lengths"/>
            </div>
          </div>
        </section>

        {/* Pro Tips Bento */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-12 border border-outline-variant bg-white flex flex-col justify-between">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">thermostat</span>
              <div>
                <h4 className="font-h3 text-h3 mb-4">Temperature Matters</h4>
                <p className="font-body-md text-body-md text-tertiary">Fingers expand in heat and contract in the cold. Measure your finger at room temperature for the most consistent fit.</p>
              </div>
            </div>
            <div className="p-12 bg-primary text-white flex flex-col justify-between">
              <span className="material-symbols-outlined text-4xl mb-6" style={{fontVariationSettings: "'FILL' 1"}}>favorite</span>
              <div>
                <h4 className="font-h3 text-h3 mb-4">The Knuckle Factor</h4>
                <p className="font-body-md text-body-md text-neutral-200">If your knuckle is significantly larger than the base of your finger, measure both and choose a size in between.</p>
              </div>
            </div>
            <div className="p-12 border border-outline-variant bg-white flex flex-col justify-between">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">edit_note</span>
              <div>
                <h4 className="font-h3 text-h3 mb-4">Measure Twice</h4>
                <p className="font-body-md text-body-md text-tertiary">We recommend measuring your finger 3 to 4 times at different times of the day to ensure a perfectly accurate result.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <div className="py-20 border border-outline-variant bg-surface-container-low relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="font-h2 text-h2 mb-6">Still Uncertain?</h2>
              <p className="font-body-lg text-body-lg text-tertiary max-w-xl mx-auto mb-10">Our specialists are available for virtual consultations to help you find your perfect fit from the comfort of home.</p>
              <button className="bg-primary text-white px-12 py-5 font-label-caps text-label-caps hover:bg-[#c5a028] transition-all duration-300">BOOK A CONSULTATION</button>
            </div>
            {/* Decorative background detail */}
            <div className="absolute top-0 right-0 w-64 h-64 border-r border-t border-primary/20 -translate-y-12 translate-x-12"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 border-l border-b border-primary/20 translate-y-12 -translate-x-12"></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
