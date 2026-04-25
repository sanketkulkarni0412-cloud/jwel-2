import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Profile() {
  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto px-12 py-20 min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Sidebar Navigation */}
          <aside className="md:col-span-3 space-y-12">
            <div className="space-y-2">
              <p className="font-label-caps text-label-caps text-outline uppercase">Welcome back,</p>
              <h2 className="font-h2 text-h2 text-on-surface">Eleanor Vance</h2>
            </div>
            <nav className="flex flex-col space-y-6">
              <a href="#profile" className="flex items-center gap-4 group transition-all duration-300">
                <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>person</span>
                <span className="font-label-caps text-label-caps text-primary border-b border-primary pb-1">Profile Details</span>
              </a>
              <a href="#orders" className="flex items-center gap-4 group transition-all duration-300">
                <span className="material-symbols-outlined text-stone-400 group-hover:text-primary transition-colors">inventory_2</span>
                <span className="font-label-caps text-label-caps text-stone-500 group-hover:text-primary transition-colors">Order History</span>
              </a>
              <a href="#wishlist" className="flex items-center gap-4 group transition-all duration-300">
                <span className="material-symbols-outlined text-stone-400 group-hover:text-primary transition-colors">favorite</span>
                <span className="font-label-caps text-label-caps text-stone-500 group-hover:text-primary transition-colors">My Wishlist</span>
              </a>
              <a href="#addresses" className="flex items-center gap-4 group transition-all duration-300">
                <span className="material-symbols-outlined text-stone-400 group-hover:text-primary transition-colors">location_on</span>
                <span className="font-label-caps text-label-caps text-stone-500 group-hover:text-primary transition-colors">Saved Addresses</span>
              </a>
              <div className="pt-8 border-t border-stone-200">
                <a href="#logout" className="flex items-center gap-4 group text-error hover:opacity-70 transition-all duration-300">
                  <span className="material-symbols-outlined">logout</span>
                  <span className="font-label-caps text-label-caps">Sign Out</span>
                </a>
              </div>
            </nav>
          </aside>

          {/* Main Content Area */}
          <div className="md:col-span-9 space-y-24">
            {/* Profile Section */}
            <section id="profile" className="space-y-12">
              <div className="flex items-end justify-between border-b border-stone-200 pb-4">
                <h3 className="font-h3 text-h3">Personal Information</h3>
                <p className="font-label-caps text-label-caps text-outline">Last updated 2 days ago</p>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <div className="flex flex-col space-y-2 group">
                  <label className="font-label-caps text-label-caps text-stone-500 group-focus-within:text-primary transition-colors">Full Name</label>
                  <input type="text" defaultValue="Eleanor Vance" className="bg-transparent border-0 border-b border-stone-300 py-2 px-0 font-body-md focus:ring-0 focus:border-primary-container transition-colors" />
                </div>
                <div className="flex flex-col space-y-2 group">
                  <label className="font-label-caps text-label-caps text-stone-500 group-focus-within:text-primary transition-colors">Email Address</label>
                  <input type="email" defaultValue="e.vance@maison.com" className="bg-transparent border-0 border-b border-stone-300 py-2 px-0 font-body-md focus:ring-0 focus:border-primary-container transition-colors" />
                </div>
                <div className="flex flex-col space-y-2 group">
                  <label className="font-label-caps text-label-caps text-stone-500 group-focus-within:text-primary transition-colors">Phone Number</label>
                  <input type="tel" defaultValue="+44 20 7946 0123" className="bg-transparent border-0 border-b border-stone-300 py-2 px-0 font-body-md focus:ring-0 focus:border-primary-container transition-colors" />
                </div>
                <div className="flex flex-col space-y-2 group">
                  <label className="font-label-caps text-label-caps text-stone-500 group-focus-within:text-primary transition-colors">Date of Birth</label>
                  <input type="text" defaultValue="14 October 1992" className="bg-transparent border-0 border-b border-stone-300 py-2 px-0 font-body-md focus:ring-0 focus:border-primary-container transition-colors" />
                </div>
                <div className="md:col-span-2 pt-6">
                  <button type="submit" className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-10 py-4 hover:bg-primary transition-colors duration-300 shadow-sm">
                    Save Changes
                  </button>
                </div>
              </form>
            </section>

            {/* Order History Section */}
            <section id="orders" className="space-y-12">
              <div className="flex items-end justify-between border-b border-stone-200 pb-4">
                <h3 className="font-h3 text-h3">Recent Orders</h3>
                <a href="#" className="font-label-caps text-label-caps text-primary hover:underline">View All Orders</a>
              </div>
              <div className="space-y-8">
                {/* Order Card 1 */}
                <div className="bg-white p-8 border border-stone-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-32 h-32 bg-stone-50 overflow-hidden flex-shrink-0">
                    <img alt="Celestial Diamond Pendant" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwplKh_IDo1bOn8JzDuDpB83syhOtCeo9Au6AN4RObR_kLYVdsbjYVb0M43NQx70HZ1OGP0tcN6rXFiJ33BaujA07pJ0TwTXtbSe4yg-na-8e02RANvojYp9rbIL31lyyAxV1TCucL0Brjvva39UzybfjEt99HQvULQC6-A-bV5KqY9_vpvfFsfEMjYEyrnfj5Hx5Xukl5WjTpwZ3PAqOtuTW281ApkHUkj3E9YOxhvTB5KWy3YNW-oUDfnIz39wVLW0OtszUXZKXF" />
                  </div>
                  <div className="flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-label-caps text-[10px] text-stone-400 mb-1">ORDER #AC-92104</p>
                        <h4 className="font-serif text-lg text-stone-800">Celestial Diamond Pendant</h4>
                      </div>
                      <span className="px-3 py-1 bg-stone-100 text-[10px] font-label-caps text-stone-600 uppercase tracking-widest">In Transit</span>
                    </div>
                    <p className="text-sm text-stone-500">18k Yellow Gold, 0.5ct Brilliant Cut</p>
                    <p className="font-serif text-primary">£4,250.00</p>
                  </div>
                  <div className="flex-shrink-0 flex md:flex-col gap-4">
                    <button className="font-label-caps text-label-caps border border-stone-200 px-6 py-3 hover:bg-stone-50 transition-colors">Track</button>
                    <button className="font-label-caps text-label-caps bg-stone-900 text-white px-6 py-3 hover:bg-stone-800 transition-colors">Details</button>
                  </div>
                </div>

                {/* Order Card 2 */}
                <div className="bg-white p-8 border border-stone-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-32 h-32 bg-stone-50 overflow-hidden flex-shrink-0">
                    <img alt="Ethereal Band Duo" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUPnfb7AHxQglHmfPKdfYZDGWqFFHyiZrLIbZxbftzTej1MpPZ5B6oAAmJOI83I0xPKfQu1xj3pA9IpaDMVbHkV2GsTy4yqlK3gJi6iQJkfP0bjRDbDmGp-UHsKsvx0Y_EkN-DqmGTP-QJ3bHCb_8dyeUbf6TnEiQ80lGZqFE5SXg59f10QeW---KHAaR1gvu0PcYQ47J4lE-MTUBLHpo61XGKE7jRnE1IAeFohtYjpodCvuwEOFrDqYlZ_E7hkAMjqdwduHVd4uej" />
                  </div>
                  <div className="flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-label-caps text-[10px] text-stone-400 mb-1">ORDER #AC-88921</p>
                        <h4 className="font-serif text-lg text-stone-800">Ethereal Band Duo</h4>
                      </div>
                      <span className="px-3 py-1 bg-secondary-fixed/30 text-[10px] font-label-caps text-on-secondary-container uppercase tracking-widest">Delivered</span>
                    </div>
                    <p className="text-sm text-stone-500">Bespoke Engraving: "Aeterna"</p>
                    <p className="font-serif text-primary">£2,100.00</p>
                  </div>
                  <div className="flex-shrink-0 flex md:flex-col gap-4">
                    <button className="font-label-caps text-label-caps border border-stone-200 px-6 py-3 hover:bg-stone-50 transition-colors">Return</button>
                    <button className="font-label-caps text-label-caps bg-stone-900 text-white px-6 py-3 hover:bg-stone-800 transition-colors">Invoices</button>
                  </div>
                </div>
              </div>
            </section>

            {/* Loyalty / Bespoke Status */}
            <section className="bg-stone-900 p-12 relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <h3 className="font-display-xl text-[32px] text-primary-container tracking-widest uppercase">The Guild Circle</h3>
                <p className="font-body-lg text-white max-w-xl opacity-90 leading-relaxed">
                  As a valued client, you have reached <span className="text-primary-container font-semibold italic">Gold Tier</span> status. Enjoy priority access to new collections and complimentary private consultations.
                </p>
                <div className="pt-4">
                  <a href="/loyalty" className="inline-block font-label-caps text-label-caps text-primary-container border border-primary-container px-8 py-4 hover:bg-primary-container hover:text-stone-900 transition-all duration-500">
                    Explore Guild Benefits
                  </a>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 border border-primary/20 rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
              <div className="absolute -right-10 -bottom-10 w-60 h-60 border border-primary/40 rounded-full group-hover:scale-125 transition-transform duration-1000"></div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
