import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function BookAppointment() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[409px] md:h-[512px] overflow-hidden">
          <img alt="Luxury Boutique Interior" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtd-8c48v_GPu8kZshDsbdc0KXIg7qdLCqarDNtnFGfKqpx3tONr8qVC9UtwlkhqhNgjb6ij1LiWboeZAEa9jfra-QFu3BoSxoaWb4AMnkNwIc8QHFKKQ_E-NcS6aWCebNiIK8p8kqs3nyHU4WNAD3VVYuiQ_Y1y2ejgd2Lbl4wA0XQvjNsHpUWN4glclQdDan6H3zSs5_kauvyGojy0U7cScJ1gE3CSe56Irb9e612JVAwRRaLnJ_k1cs86kEO40ndjfAcADqOpZ8" />
          <div className="absolute inset-0 bg-white/20 flex flex-col items-center justify-center text-center px-4">
            <h1 className="font-h1 text-h1 text-on-surface mb-4">Book Your Experience</h1>
            <p className="font-body-lg text-body-lg max-w-xl text-on-surface-variant">An exclusive moment of discovery tailored to your desires, hosted in our most prestigious global boutiques.</p>
          </div>
        </section>

        {/* Booking Interface */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Selection */}
            <div className="lg:col-span-7 space-y-16">
              {/* 1. Service Selection */}
              <div className="space-y-8">
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">Step 01</span>
                <h2 className="font-h2 text-h2 border-b border-neutral-100 pb-4">Choose Service</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="group relative cursor-pointer">
                    <input defaultChecked className="peer sr-only" name="service" type="radio" />
                    <div className="p-8 border border-neutral-200 bg-white transition-all duration-500 peer-checked:border-primary-container peer-checked:shadow-sm">
                      <h3 className="font-h3 text-h3 mb-2">Private Consultation</h3>
                      <p className="font-body-md text-neutral-500 text-sm">60 minutes personal guidance with our Lead Gemologist.</p>
                      <div className="mt-4 flex items-center text-primary-container opacity-0 peer-checked:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined mr-2" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                        <span className="font-label-caps text-[10px]">Selected</span>
                      </div>
                    </div>
                  </label>
                  <label className="group relative cursor-pointer">
                    <input className="peer sr-only" name="service" type="radio" />
                    <div className="p-8 border border-neutral-200 bg-white transition-all duration-500 peer-checked:border-primary-container peer-checked:shadow-sm">
                      <h3 className="font-h3 text-h3 mb-2">Store Visit</h3>
                      <p className="font-body-md text-neutral-500 text-sm">30 minutes exploration of our current seasonal collections.</p>
                      <div className="mt-4 flex items-center text-primary-container opacity-0 peer-checked:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined mr-2" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                        <span className="font-label-caps text-[10px]">Selected</span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* 2. Store Selector */}
              <div className="space-y-8">
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">Step 02</span>
                <h2 className="font-h2 text-h2 border-b border-neutral-100 pb-4">Select Boutique</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <button className="flex flex-col items-center p-6 bg-white border border-neutral-200 hover:border-primary-container transition-all group">
                    <span className="font-serif text-lg tracking-widest mb-1">LONDON</span>
                    <span className="font-label-caps text-[10px] text-neutral-400">Mayfair District</span>
                  </button>
                  <button className="flex flex-col items-center p-6 bg-white border-2 border-primary-container shadow-sm group">
                    <span className="font-serif text-lg tracking-widest mb-1 text-primary">NEW YORK</span>
                    <span className="font-label-caps text-[10px] text-primary-container">Fifth Avenue</span>
                  </button>
                  <button className="flex flex-col items-center p-6 bg-white border border-neutral-200 hover:border-primary-container transition-all group">
                    <span className="font-serif text-lg tracking-widest mb-1">PARIS</span>
                    <span className="font-label-caps text-[10px] text-neutral-400">Place Vendôme</span>
                  </button>
                </div>
              </div>

              {/* 3. Calendar & Time */}
              <div className="space-y-8">
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">Step 03</span>
                <h2 className="font-h2 text-h2 border-b border-neutral-100 pb-4">Date & Time</h2>
                <div className="flex flex-col md:flex-row gap-12">
                  {/* Minimal Calendar UI */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="font-serif text-lg">December 2024</h4>
                      <div className="flex gap-4">
                        <button className="material-symbols-outlined text-neutral-400 hover:text-primary">chevron_left</button>
                        <button className="material-symbols-outlined text-neutral-400 hover:text-primary">chevron_right</button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 text-center text-xs font-label-caps text-neutral-400 mb-4">
                      <div>MO</div><div>TU</div><div>WE</div><div>TH</div><div>FR</div><div>SA</div><div>SU</div>
                    </div>
                    <div className="grid grid-cols-7 text-center font-body-md">
                      <div className="py-3 text-neutral-200">25</div>
                      <div className="py-3 text-neutral-200">26</div>
                      <div className="py-3 text-neutral-200">27</div>
                      <div className="py-3 text-neutral-200">28</div>
                      <div className="py-3 text-neutral-200">29</div>
                      <div className="py-3 text-neutral-200">30</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">1</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">2</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">3</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">4</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">5</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">6</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">7</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">8</div>
                      <div className="py-3 bg-primary text-white font-bold">9</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">10</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">11</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">12</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">13</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">14</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">15</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">16</div>
                      <div className="py-3 hover:bg-neutral-50 cursor-pointer transition-colors">17</div>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="w-full md:w-48 space-y-3 h-[300px] overflow-y-auto hide-scrollbar pr-4">
                    <button className="w-full py-3 border border-neutral-200 font-label-caps text-xs hover:border-primary-container transition-all">10:00 AM</button>
                    <button className="w-full py-3 border border-neutral-200 font-label-caps text-xs hover:border-primary-container transition-all">11:30 AM</button>
                    <button className="w-full py-3 border-2 border-primary-container font-label-caps text-xs text-primary">02:00 PM</button>
                    <button className="w-full py-3 border border-neutral-200 font-label-caps text-xs hover:border-primary-container transition-all">03:30 PM</button>
                    <button className="w-full py-3 border border-neutral-200 font-label-caps text-xs hover:border-primary-container transition-all">05:00 PM</button>
                    <button className="w-full py-3 border border-neutral-200 font-label-caps text-xs opacity-40 cursor-not-allowed">06:30 PM</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Registration Form (Sticky) */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-12 bg-white p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-neutral-100">
              <div className="space-y-4">
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">Confirmation</span>
                <h2 className="font-h2 text-h2">Finalize Booking</h2>
                <p className="font-body-md text-neutral-500 text-sm">Please provide your details for the consultation.</p>
              </div>
              
              <form className="space-y-10">
                <div className="space-y-8">
                  <div className="relative">
                    <input type="text" id="name" className="peer w-full border-0 border-b border-neutral-300 py-3 focus:ring-0 focus:border-primary-container bg-transparent placeholder-transparent" placeholder=" " />
                    <label htmlFor="name" className="absolute left-0 top-3 font-label-caps text-[10px] text-neutral-400 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-primary">FULL NAME</label>
                  </div>
                  <div className="relative">
                    <input type="email" id="email" className="peer w-full border-0 border-b border-neutral-300 py-3 focus:ring-0 focus:border-primary-container bg-transparent placeholder-transparent" placeholder=" " />
                    <label htmlFor="email" className="absolute left-0 top-3 font-label-caps text-[10px] text-neutral-400 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-primary">EMAIL ADDRESS</label>
                  </div>
                  <div className="relative">
                    <select id="interest" className="peer w-full border-0 border-b border-neutral-300 py-3 focus:ring-0 focus:border-primary-container bg-transparent appearance-none font-label-caps text-xs text-neutral-400 focus:text-neutral-900" defaultValue="">
                      <option value="" disabled>SELECT AREA OF INTEREST</option>
                      <option value="bespoke">Bespoke Design</option>
                      <option value="bridal">Bridal & Engagement</option>
                      <option value="heritage">Heritage Collections</option>
                      <option value="timepieces">Timepieces</option>
                    </select>
                    <span className="absolute right-0 top-4 material-symbols-outlined text-neutral-400 pointer-events-none">expand_more</span>
                  </div>
                  <div className="relative">
                    <textarea id="notes" rows={2} className="peer w-full border-0 border-b border-neutral-300 py-3 focus:ring-0 focus:border-primary-container bg-transparent placeholder-transparent resize-none" placeholder=" "></textarea>
                    <label htmlFor="notes" className="absolute left-0 top-3 font-label-caps text-[10px] text-neutral-400 transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-primary">SPECIAL REQUIREMENTS (OPTIONAL)</label>
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-primary-container text-white py-5 font-label-caps tracking-[0.2em] hover:bg-[#C5A028] transition-all duration-300 shadow-lg shadow-primary-container/20">
                    REQUEST CONSULTATION
                  </button>
                  <p className="text-[10px] text-center mt-6 text-neutral-400 font-label-caps uppercase tracking-widest leading-loose">
                    By clicking above, you agree to our privacy policy regarding personal data.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Decorative Quote Section */}
        <section className="bg-neutral-50 py-section-gap overflow-hidden">
          <div className="max-w-4xl mx-auto text-center px-6">
            <span className="material-symbols-outlined text-primary-container text-4xl mb-8">auto_awesome</span>
            <h3 className="font-h1 text-h2 italic text-on-surface-variant leading-relaxed">
              "Every masterpiece begins with a conversation. We look forward to welcoming you into the world of Aura & Gilded."
            </h3>
            <p className="mt-8 font-label-caps text-label-caps tracking-[0.3em] text-primary">THE ATELIER EXPERIENCE</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
