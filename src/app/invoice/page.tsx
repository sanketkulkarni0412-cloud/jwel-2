export default function Invoice() {
  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col items-center py-12 md:py-24">
      {/* Action Bar (Non-Printable) */}
      <div className="no-print w-full max-w-[1000px] mb-12 flex justify-between items-center px-6">
        <a href="/order-confirmation" className="group flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          <span className="font-label-caps text-label-caps">Back to Order</span>
        </a>
        <div className="flex gap-4">
          <button className="bg-primary-container text-on-primary-container px-8 py-3 font-label-caps text-label-caps hover:bg-on-secondary-container hover:text-white transition-all duration-300 flex items-center gap-2 shadow-sm cursor-pointer">
            <span className="material-symbols-outlined text-lg">download</span>
            DOWNLOAD PDF
          </button>
        </div>
      </div>

      {/* Invoice Canvas */}
      <main className="print-container bg-white w-full max-w-[1000px] min-h-[1200px] shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-neutral-100 p-12 md:p-20 flex flex-col">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start border-b border-neutral-100 pb-16 mb-16">
          <div className="mb-8 md:mb-0">
            <h1 className="font-display-xl text-[32px] tracking-[0.3em] text-primary mb-4 uppercase">Aura & Gilded</h1>
            <p className="font-label-caps text-label-caps text-neutral-500 max-w-[200px]">EXQUISITE ARTISTRY & TIMELESS HERITAGE</p>
          </div>
          <div className="text-right">
            <h2 className="font-h2 text-h2 mb-4">INVOICE</h2>
            <div className="space-y-1">
              <p className="font-label-caps text-label-caps text-neutral-400">Invoice Number</p>
              <p className="font-body-md font-medium">#INV-2024-8842</p>
            </div>
            <div className="space-y-1 mt-4">
              <p className="font-label-caps text-label-caps text-neutral-400">Date of Issue</p>
              <p className="font-body-md">November 14, 2024</p>
            </div>
          </div>
        </header>

        {/* Addresses Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <h3 className="font-label-caps text-label-caps text-primary border-b border-neutral-100 pb-3 mb-6">BILLING DETAILS</h3>
            <div className="space-y-1 text-on-surface-variant font-body-md">
              <p className="font-semibold text-on-surface">Eleanor Vance</p>
              <p>882 Mayfair Street</p>
              <p>London, W1J 8AQ</p>
              <p>United Kingdom</p>
              <p className="pt-2 italic text-sm">eleanor.vance@example.com</p>
            </div>
          </div>
          <div>
            <h3 className="font-label-caps text-label-caps text-primary border-b border-neutral-100 pb-3 mb-6">SHIPPING DESTINATION</h3>
            <div className="space-y-1 text-on-surface-variant font-body-md">
              <p className="font-semibold text-on-surface">Eleanor Vance</p>
              <p>882 Mayfair Street</p>
              <p>London, W1J 8AQ</p>
              <p>United Kingdom</p>
              <p className="pt-2 text-sm">Express Secure Delivery</p>
            </div>
          </div>
        </section>

        {/* Product Table */}
        <section className="mb-16 flex-grow">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-on-surface/10">
                <th className="py-6 font-label-caps text-label-caps text-neutral-500">ITEM DESCRIPTION</th>
                <th className="py-6 font-label-caps text-label-caps text-neutral-500">SKU</th>
                <th className="py-6 font-label-caps text-label-caps text-neutral-500 text-right">PRICE</th>
                <th className="py-6 font-label-caps text-label-caps text-neutral-500 text-right">TAX</th>
                <th className="py-6 font-label-caps text-label-caps text-neutral-500 text-right">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              <tr>
                <td className="py-8">
                  <p className="font-h3 text-[18px] text-on-surface mb-1">Ethereal Bloom Diamond Ring</p>
                  <p className="text-sm text-neutral-400 font-body-md">18k White Gold, 2.5 Carat Brilliant Cut</p>
                </td>
                <td className="py-8 font-label-caps text-neutral-500">AG-RG-8221</td>
                <td className="py-8 text-right font-body-md">£12,450.00</td>
                <td className="py-8 text-right font-body-md">£2,490.00</td>
                <td className="py-8 text-right font-body-md font-medium text-on-surface">£14,940.00</td>
              </tr>
              <tr>
                <td className="py-8">
                  <p className="font-h3 text-[18px] text-on-surface mb-1">Celestial Pearl Pendant</p>
                  <p className="text-sm text-neutral-400 font-body-md">South Sea Pearl, Diamond Pavé Bale</p>
                </td>
                <td className="py-8 font-label-caps text-neutral-500">AG-PN-3304</td>
                <td className="py-8 text-right font-body-md">£4,200.00</td>
                <td className="py-8 text-right font-body-md">£840.00</td>
                <td className="py-8 text-right font-body-md font-medium text-on-surface">£5,040.00</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Summary Section */}
        <section className="flex flex-col items-end border-t border-neutral-100 pt-12">
          <div className="w-full md:w-1/3 space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-label-caps text-label-caps text-neutral-400">SUBTOTAL</span>
              <span className="font-body-md">£16,650.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label-caps text-label-caps text-neutral-400">TAX (20% VAT)</span>
              <span className="font-body-md">£3,330.00</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label-caps text-label-caps text-neutral-400">SHIPPING</span>
              <span className="font-body-md">COMPLIMENTARY</span>
            </div>
            <div className="pt-6 mt-6 border-t-2 border-primary/20 flex justify-between items-center">
              <span className="font-label-caps text-label-caps text-primary">GRAND TOTAL</span>
              <span className="font-h2 text-h2 text-primary">£19,980.00</span>
            </div>
          </div>
        </section>

        {/* Footer / Terms Section */}
        <footer className="mt-24 pt-12 border-t border-neutral-50 text-center">
          <p className="font-label-caps text-[10px] tracking-widest text-neutral-400 uppercase mb-8">
            © 2024 AURA & GILDED HOUSE OF FINE JEWELRY. ALL RIGHTS RESERVED.
          </p>
          <div className="grid grid-cols-3 gap-8 text-left max-w-[600px] mx-auto">
            <div>
              <h4 className="font-label-caps text-[10px] text-primary mb-2">PAYMENT INFO</h4>
              <p className="text-[11px] text-neutral-500 leading-relaxed">Account: 8820 1192<br />Sort Code: 20-44-12<br />Bank: Heritage Royal Bank</p>
            </div>
            <div>
              <h4 className="font-label-caps text-[10px] text-primary mb-2">AUTHENTICITY</h4>
              <p className="text-[11px] text-neutral-500 leading-relaxed">Each piece is certified by GIA. Retain this invoice for insurance valuations.</p>
            </div>
            <div>
              <h4 className="font-label-caps text-[10px] text-primary mb-2">CONTACT</h4>
              <p className="text-[11px] text-neutral-500 leading-relaxed">concierge@aura-gilded.com<br />+44 (0) 20 7946 0122</p>
            </div>
          </div>
        </footer>
      </main>

      {/* Decorative Bottom Spacer (Non-Printable) */}
      <div className="no-print mt-12 mb-24 flex flex-col items-center gap-6">
        <div className="h-px w-24 bg-outline-variant"></div>
        <p className="font-label-caps text-label-caps text-neutral-400 italic">Thank you for choosing Aura & Gilded.</p>
      </div>
    </div>
  );
}
