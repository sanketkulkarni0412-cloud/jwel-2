import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[921px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="High-end jewelry" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB53A-1LiqIUHv8qL51AeMOFDdyKNWit6aPRAvc9v7UuZmvwfjrWQ_hy599ymceEh_CX2UVsdBLdrSsQM_IfQqsJugNqKRue_RYYnxoQnFdmU-m_319u3Wbcmrthf22JPjv7XHDfqXRq6BZaQqP_A4-ZgEwMRqWLAx4bqdh1d10KdcZ1VhBJ__1EMuzoOeUpPd4TV1u3zXsTQ8qe5GeioEA90oZmxQmvBmOfJNwAMM-FSBKo0C1FNul_BjwQaNrJvNMdGCdEZE0bHV9"/>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4">
          <p className="font-label-caps text-label-caps text-white mb-6 tracking-[0.3em]">THE ART OF BRILLIANCE</p>
          <h2 className="font-display-xl text-display-xl text-white mb-10 leading-tight">Masterpieces of <br/> Timeless Heritage</h2>
          <div className="flex justify-center gap-6">
            <button className="bg-primary-container text-on-primary-fixed font-label-caps text-label-caps px-10 py-5 tracking-widest hover:bg-primary-fixed-dim transition-all duration-300">
              SHOP COLLECTION
            </button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-section-gap px-margin-desktop max-w-[1920px] mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-h1 text-h1 text-on-surface mb-4">Curated Selections</h2>
          <p className="font-body-lg text-body-lg text-tertiary max-w-xl mx-auto">Exquisite craftsmanship meeting contemporary design in every meticulously hand-finished piece.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Category: Rings */}
          <div className="group cursor-pointer">
            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
              <img alt="Luxury Rings" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxgfUTqrUFIkuiKha5A5BoWKdK8uy2CjAwxUiexVBNlnUVV173X7oijGbJaMwGeo5XkEjcav8salhEeYp8Ewt2FrMAG3qGmqFvUiGfOnztFaCgb0OgIq1xCDrxFhea5jSh-f2OCtPGj7s3X1BpTPOk9wCtSSGhFDAG9owGabqKuc8DufP1pbC2gk65cYZd44k_1NGIRFYSHePoJ1qVmbYdsueF6m9IocOjfIkt2uEzto1_6zEXQBMWvRZc0W546z2D8aNp0_MGy2Kc"/>
            </div>
            <div className="text-center">
              <h3 className="font-h3 text-h3 mb-2">Rings</h3>
              <p className="font-label-caps text-label-caps text-primary tracking-widest">DISCOVER MORE</p>
            </div>
          </div>
          {/* Category: Necklaces */}
          <div className="group cursor-pointer">
            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
              <img alt="Luxury Necklaces" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDbVAJ5OW5aIRXclgCEIYxOQLxxkl-qVDv5tLo7Eo-bhiMWwPT6StwwJDZdtKIsOLyfLiJ-y7wiiergCxusbefKgppZubbJkKwj_XRla-LYVoRmkZiVB8uFqIkLHKO29_7kAdtvdG6OWgmIQCUmYNoEbVkNAf-N6-D3hDRc-YsUeXAvATVroz_iU3sNFvxLOx5hYoAxgsqyHtDcvQIT_GsJzIvbjyC9xbwIk3gObUH7Cm7Cg4dXgtebj6kCa5DzNVMTvuM23XuOi16"/>
            </div>
            <div className="text-center">
              <h3 className="font-h3 text-h3 mb-2">Necklaces</h3>
              <p className="font-label-caps text-label-caps text-primary tracking-widest">DISCOVER MORE</p>
            </div>
          </div>
          {/* Category: Bracelets */}
          <div className="group cursor-pointer">
            <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
              <img alt="Luxury Bracelets" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq3NHFnnlGTbxX3EbZROBsJNY1vy3IWGl_i78Sbs6NqPFmDdcHP5ePgrh_nRecLApzsmEcsXza7aOvntfGPHrvBxL59v59KsvB97fIbAl525-EAS6t021mo5D35GLwDTvvb6gZFtJEgnPwPP3HTPV1WJmzkx5ZiVprUalql1TkRe0_74hvU36utRBdcN6_VVcd_BeqepTbMIEc4t-_0lPIHCIpaNk5PkzZC-v496Zb1ssQrj8iAG2Lg5j8QUuGohshpmlkL3S8SPCe"/>
            </div>
            <div className="text-center">
              <h3 className="font-h3 text-h3 mb-2">Bracelets</h3>
              <p className="font-label-caps text-label-caps text-primary tracking-widest">DISCOVER MORE</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Heritage Section */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="max-w-[1400px] mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 items-center gap-20">
          <div className="order-2 lg:order-1">
            <h4 className="font-label-caps text-label-caps text-primary mb-6 tracking-widest">SINCE 1924</h4>
            <h2 className="font-h1 text-h1 mb-8 leading-tight">A Century of Unrivaled Craftsmanship</h2>
            <div className="space-y-6 text-tertiary font-body-lg text-body-lg">
              <p>Aura & Gilded was founded on the principles of absolute perfection. Each piece is a testament to the artisans who have dedicated their lives to mastering the dance between metal and gemstone.</p>
              <p>Our legacy is built upon rare ethically sourced materials and a commitment to timeless elegance that transcends fleeting trends.</p>
            </div>
            <button className="mt-10 border border-primary-container text-primary font-label-caps text-label-caps px-8 py-4 tracking-widest hover:bg-primary-container hover:text-white transition-all duration-300">
              EXPLORE OUR STORY
            </button>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img alt="Craftsmanship" className="w-full h-auto shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvriy_CKf_PKzHvrH-5nMMTH5qZagCbgvGK8H_FGkHchWOWeoR_hUCtjFKj8lKdUX_qicr_hZeAqKZP3ASG07El9aqZGiKzlJNO8jYwy7ANKS2UHAFPRnkSfEhTJbdVly0_LmckhZ3Q6jA09jyPCh56aLWKYPXmjGwKi5BHyMEEPNRsmpE1qm-J1sA3idDqTL1R_hweOnvQMeld9Ztg_E4rkxLXFunYH-aAJVaQQha8VQfmRRBikl5i_iARN2f9FLpWAiA-NccQAM-"/>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 hidden xl:block border border-stone-100">
                <p className="font-h3 text-h3 text-on-surface">&quot;Gold is not just a metal; it&apos;s a memory frozen in time.&quot;</p>
                <p className="font-label-caps text-label-caps text-tertiary mt-4">— ELARA VANCE, FOUNDER</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed (Asymmetric Bento Grid) */}
      <section className="py-section-gap px-margin-desktop max-w-[1920px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-h1 text-h1 mb-4">World of Aura</h2>
            <p className="font-body-md text-body-md text-tertiary">Share your moments with #AuraMoments</p>
          </div>
          <a className="font-label-caps text-label-caps border-b border-primary pb-1 text-primary" href="#">FOLLOW US @AURAANDGILDED</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[600px]">
          <div className="col-span-2 row-span-2 overflow-hidden group">
            <img alt="Insta 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9lwOz67jwA_AoxBFbIrTkKihhK_Lux3Hi2u8P5LqFwafJyKCsAoz8yETPXy0hJJutb7h5JSsMR29MJtfRCgaQQLrK1KlGEOAGNi8eP5frp18Qb3rPCi0fBUEDEoQjF8D8eUYP4jIyKG0JwYFpdc1AF3GgKW8wuadtErlxiojlewEKVE9xT2aV0mb39OQp4nv9fHbWabqgSXfguzKVVq8PRpzdgXGhlxLk9QcYuDnLR61Dj-ESYQVY5TmbAns0rLnKQ7Ku5ygfVV0K"/>
          </div>
          <div className="overflow-hidden group">
            <img alt="Insta 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzO1-3xG8ebFvknrbp2eZoiL975P2KPrxshVkUllxGNJmMFR8eBI3ocm_0apvA-JzzO6Oj4R5O_eOp1XcSFH2U7Bu2ruHWi0e6pNvnmS84TC6pcLITP6edscAmhlcfFvUyZ07tkMP3uNyg8J9hqdBHimGVmvegPgIihjnT_E6yjDCII54_xtdB31--nxxht7qAlkVNIxtChz4-yT3gwh_72TaDNuuVM4R2MHZmvkFkU53X5ETt4gb69KXsJC5w6cyWKVzA8D0Gzj_o"/>
          </div>
          <div className="overflow-hidden group">
            <img alt="Insta 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd4Dbn8d7X_O0f5uKWcrVc_QzTFg9Vyi21J47vSI_H-qyHSxnbc1EDHM_N7CV9gi5yNHqaRJUVdiNoUtmH5Rcc0iXKMZuUh4PT00Y8kfqG3BKPXsFOSIeCFZf_mmSBKwyEoIXjkpb4mjwjotWAUf3-DO47SDZUnct2OjIqkz867PhggsrLI-sJQssEij_IM9dtvse3kof8TcZHv9rptEOI-SuGPNSupRbwBs9cjbtFHmqbLC9GQOSH970SFaqADJaXmWLuCOdaC4Ai"/>
          </div>
          <div className="col-span-2 overflow-hidden group">
            <img alt="Insta 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkmikiWCHqPR2KXMOlCywyJM0wLRUfEcNCNnKD9RtFzyc0Y3iZTz52iZm3_09McmjJJ5Y5bSU_glitIGtG_Q1G6InfxIg8lCqOJ-iZEUyY2EHdevmKx_lLxudar38gSaZqObWbn-JdOYcRdjbyS3gI6stQXk1Z_Httbp0W4fnRSZG834TfPCc53BXqZ-i5GqdQh8fYzmFXJgj720hk1CYzJNuxZCK-5ZV7m9uoOsxq_Yi6m29gQG3m4v7_TPIzWlD51d9w3gTLgha6"/>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
