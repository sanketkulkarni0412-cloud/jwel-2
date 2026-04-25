import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Loyalty() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-24 px-6 md:px-16 max-w-[1440px] mx-auto">
        {/* Dashboard Hero */}
        <header className="mb-20 text-center md:text-left grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          <div>
            <span className="font-label-caps text-label-caps text-primary tracking-[0.3em] uppercase block mb-4">The Guild Circle</span>
            <h1 className="font-h1 text-h1 text-on-surface mb-6">Welcome back, Elena</h1>
            <p className="font-body-lg text-body-lg text-neutral-500 max-w-lg">Your journey through luminescence continues. Discover your curated rewards and exclusive access below.</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant p-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm">
            <div className="text-center md:text-left">
              <span className="font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest block mb-2">Membership Tier</span>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
                <span className="font-display-xl text-3xl tracking-widest text-on-surface">GOLD</span>
              </div>
            </div>
            <div className="h-px md:h-12 w-12 md:w-px bg-outline-variant"></div>
            <div className="text-center md:text-left">
              <span className="font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest block mb-2">Available Points</span>
              <div className="font-display-xl text-3xl tracking-widest text-primary">24,850</div>
            </div>
          </div>
        </header>

        {/* Tier Progress */}
        <section className="mb-32">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-4">
              <span className="font-label-caps text-label-caps text-on-surface">Current: Gold</span>
              <span className="font-label-caps text-label-caps text-neutral-400 uppercase">Next: Platinum (30,000 pts)</span>
            </div>
            <div className="w-full h-1 bg-surface-container-high relative">
              <div className="absolute top-0 left-0 h-full bg-primary-container" style={{width: "82.8%"}}></div>
            </div>
            <p className="mt-4 font-body-md text-neutral-500 text-center italic">Only 5,150 points until your Platinum initiation.</p>
          </div>
        </section>

        {/* Exclusive Benefits Bento Grid */}
        <section className="mb-32">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-h2 text-h2 text-on-surface">Exclusive Benefits</h2>
            <a className="font-label-caps text-label-caps text-primary border-b border-primary pb-1 hover:text-on-secondary-container transition-all" href="#">View All Privileges</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Large Feature */}
            <div className="md:col-span-2 relative group overflow-hidden bg-neutral-900 aspect-[16/9] md:aspect-auto h-[400px]">
              <img className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" data-alt="Intimate evening gala event with crystal chandeliers, elegant guests in black tie, and golden warm lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYfsKiePpGLmtXI0j5LggZH_BegexTTQS59g9ZMaBlQyBy7aMHeYSdYQlE8iQv-hhW4StxlDo204lZalEH07a9_QfuumFioNqIXIzptt9gH6DYN8MlthIaXxnJFjyxJzvFBtGiNcp-bgW7nx9Vw0aaS1pjYYY9--aG8QOanaWv3-5cWtXt6_i2iFyhgzB1KX13ryktt4aiDmc_XePfjyT_U27S-ewu6YmZNzpu_kUjWDDLMSqoz4s6xcN6ZrKDlW1-OMj741kcsp-n" alt="The Solstice Gala" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10">
                <span className="font-label-caps text-label-caps text-primary-container tracking-[0.2em] mb-4 block">Event Invitation</span>
                <h3 className="font-h3 text-h3 text-white mb-4">The Solstice Gala: Private Viewing</h3>
                <p className="text-neutral-300 font-body-md max-w-md mb-6">An exclusive evening at our Paris atelier to preview the 'Celestial' High Jewellery collection before the global debut.</p>
                <button className="px-8 py-3 bg-primary-container text-on-primary-container font-label-caps text-label-caps hover:bg-on-secondary-container transition-colors uppercase tracking-widest">Request RSVP</button>
              </div>
            </div>
            {/* Secondary Features */}
            <div className="flex flex-col gap-8">
              <div className="bg-surface-container-low p-8 border border-outline-variant flex-1 flex flex-col justify-center">
                <span className="material-symbols-outlined text-primary mb-4">auto_awesome</span>
                <h4 className="font-h3 text-xl mb-2 text-on-surface">Early Access</h4>
                <p className="text-neutral-500 font-body-md">Shop new collections 48 hours before the public release.</p>
              </div>
              <div className="bg-surface-container-low p-8 border border-outline-variant flex-1 flex flex-col justify-center">
                <span className="material-symbols-outlined text-primary mb-4">local_shipping</span>
                <h4 className="font-h3 text-xl mb-2 text-on-surface">Concierge Delivery</h4>
                <p className="text-neutral-500 font-body-md">Complimentary white-glove shipping and returns on all orders.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How to Earn More */}
        <section className="mb-32 bg-white border border-outline-variant p-12 md:p-20">
          <div className="text-center mb-16">
            <h2 className="font-h2 text-h2 text-on-surface mb-4">How to Earn More</h2>
            <p className="text-neutral-500 font-body-lg max-w-xl mx-auto">Enhance your status within The Guild Circle through these curated engagements.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full border border-outline-variant flex items-center justify-center mx-auto mb-6 group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-primary">shopping_cart</span>
              </div>
              <h5 className="font-label-caps text-label-caps text-on-surface mb-2">Acquisitions</h5>
              <p className="text-xs text-neutral-400 uppercase tracking-tighter">10 Pts per $1 Spent</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full border border-outline-variant flex items-center justify-center mx-auto mb-6 group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-primary">diversity_3</span>
              </div>
              <h5 className="font-label-caps text-label-caps text-on-surface mb-2">Refer a Peer</h5>
              <p className="text-xs text-neutral-400 uppercase tracking-tighter">5,000 Pts per Referral</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full border border-outline-variant flex items-center justify-center mx-auto mb-6 group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-primary">diamond</span>
              </div>
              <h5 className="font-label-caps text-label-caps text-on-surface mb-2">Atelier Visit</h5>
              <p className="text-xs text-neutral-400 uppercase tracking-tighter">1,000 Pts per Consultation</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 rounded-full border border-outline-variant flex items-center justify-center mx-auto mb-6 group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-primary">reviews</span>
              </div>
              <h5 className="font-label-caps text-label-caps text-on-surface mb-2">Share Your Story</h5>
              <p className="text-xs text-neutral-400 uppercase tracking-tighter">500 Pts per Review</p>
            </div>
          </div>
        </section>

        {/* Rewards History */}
        <section>
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-h2 text-h2 text-on-surface">Rewards History</h2>
            <div className="flex gap-4">
              <button className="font-label-caps text-[10px] text-neutral-400 border border-outline-variant px-4 py-2 hover:border-primary transition-colors">All Time</button>
              <button className="font-label-caps text-[10px] text-neutral-400 border border-outline-variant px-4 py-2 hover:border-primary transition-colors">Downloads</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-outline-variant">
                  <th className="pb-6 font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest">Date</th>
                  <th className="pb-6 font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest">Activity</th>
                  <th className="pb-6 font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest">Reference</th>
                  <th className="pb-6 font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                <tr className="group">
                  <td className="py-8 font-body-md text-on-surface">Oct 24, 2024</td>
                  <td className="py-8 font-body-md text-on-surface">Acquisition: 'Ethereal' Diamond Pendant</td>
                  <td className="py-8 font-body-md text-neutral-400">#AG-90321</td>
                  <td className="py-8 font-body-md text-primary font-semibold text-right">+12,500</td>
                </tr>
                <tr className="group">
                  <td className="py-8 font-body-md text-on-surface">Sep 12, 2024</td>
                  <td className="py-8 font-body-md text-on-surface">Reward Redeemed: Private Valet Service</td>
                  <td className="py-8 font-body-md text-neutral-400">#RD-44102</td>
                  <td className="py-8 font-body-md text-error text-right">-2,000</td>
                </tr>
                <tr className="group">
                  <td className="py-8 font-body-md text-on-surface">Aug 05, 2024</td>
                  <td className="py-8 font-body-md text-on-surface">Birthday Excellence Bonus</td>
                  <td className="py-8 font-body-md text-neutral-400">#SYS-BONUS</td>
                  <td className="py-8 font-body-md text-primary font-semibold text-right">+5,000</td>
                </tr>
                <tr className="group">
                  <td className="py-8 font-body-md text-on-surface">Jul 19, 2024</td>
                  <td className="py-8 font-body-md text-on-surface">Acquisition: Gold Link Bracelet</td>
                  <td className="py-8 font-body-md text-neutral-400">#AG-88219</td>
                  <td className="py-8 font-body-md text-primary font-semibold text-right">+8,200</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-12 text-center">
            <button className="font-label-caps text-label-caps text-neutral-400 uppercase tracking-widest hover:text-primary transition-colors">Load More History</button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
