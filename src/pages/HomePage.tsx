import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { products, categories } from "@/data/products";
import { generateBulkInquiryUrl } from "@/utils/whatsapp";
import { ArrowRight, Truck, ShieldCheck, Zap, PackageOpen, ChevronRight, MapPin, Clock, Infinity as InfinityIcon, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { config } from "@/config";

export default function HomePage() {
  const ldJson = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": config.COMPANY_NAME,
    "description": config.COMPANY_TAGLINE,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Meerut",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "telephone": `+${config.WHATSAPP_NUMBER}`,
    "url": "https://packfolio.in"
  };

  return (
    <Layout>
      <SEO
        title="Packaging Supplier in Meerut | Courier Bags & Packaging Materials"
        description="Buy courier bags, bubble mailers & packaging supplies for Amazon, Flipkart & Meesho sellers. Bulk orders available. Based in Meerut, UP."
      >
        <script type="application/ld+json">{JSON.stringify(ldJson)}</script>
      </SEO>

      <section className="dispatch-hero relative isolate overflow-hidden text-white">
        <picture>
          <source media="(max-width: 767px)" srcSet={import.meta.env.BASE_URL + "images/dispatch-small.webp"} />
          <img width="1942" height="809" src={import.meta.env.BASE_URL + "images/dispatch.webp"} alt="Illustration of PackFolio shipping boxes, mailers, tape and labels"/>
        </picture>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 relative py-9 lg:py-16">
          <div>
            <div className="flex gap-2 items-center text-xs font-semibold mb-5">
              <ShieldCheck className="text-orange-400 shrink-0" size={19}/>B2B packaging supplier in Meerut
            </div>
            <h1 className="font-display font-extrabold text-[clamp(2.6rem,5.4vw,4.8rem)] tracking-[-.045em] leading-[1.01] mb-5">
              Packaging That<br /><span className="text-orange-400">Powers Your</span><br />Business
            </h1>
            <p className="text-slate-100 sm:text-lg md:max-w-[42vw] lg:max-w-md mb-7">
              Wholesale courier bags, boxes & tapes for Amazon, Flipkart & Meesho sellers — shipped from Meerut.
            </p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-4 font-semibold bg-orange-400 hover:bg-orange-300 text-slate-950">
                <Link href="/products">Browse Products <ArrowRight size={17}/></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-4 text-white bg-slate-950/60 border-white/60 hover:bg-white hover:text-primary font-semibold">
                <a href={generateBulkInquiryUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Get WhatsApp Quote</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-primary text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-3 divide-x divide-white/20 py-5 text-center">
          {[["B2B", "Wholesale quotes"], ["Meerut", "Dispatch location"], ["Custom", "Logo printing"]].map(([value,label]) =>
            <div key={label} className="sm:flex items-center justify-center gap-3 px-2">
              <strong className="text-xl sm:text-3xl font-display">{value}</strong>
              <p className="text-xs sm:text-sm text-slate-200">{label}</p>
            </div>)}
        </div>
      </div>
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="flex justify-between items-center mb-7 gap-4">
          <h2 className="font-display text-3xl font-bold text-primary">Shop by category</h2>
          <Link href="/products" className="flex gap-2 items-center text-sm font-semibold text-orange-700">View all <ArrowRight size={16}/></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map(category => {
            const product = products.find(p => p.categoryId === category.id);
            return <Link key={category.id} href={`/products/${category.id}`} className="shop-tile group rounded-2xl bg-stone-100 p-4 hover:bg-orange-50 transition-colors">
              <img alt="" loading="lazy" className="aspect-square object-contain mix-blend-multiply group-hover:scale-105 transition-transform" src={product?.image.replace(/\.\w+$/, ".webp")}/>
              <div className="flex gap-1 justify-between items-center font-semibold text-primary mt-4 text-sm lg:text-base">{category.name}<ArrowRight size={16} className="shrink-0"/></div>
            </Link>
          })}
          <Link className="md:hidden bg-primary text-white rounded-2xl flex flex-col justify-center gap-3 p-4 font-semibold" href="/custom-packaging"><PackageOpen/>Custom Packaging<ArrowRight/></Link>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="pb-10 bg-background max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-6 bg-secondary/40 border border-border rounded-2xl">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <p className="font-medium text-foreground">Custom printing available on request</p>
          </div>
          <div className="flex items-center gap-4 p-6 bg-secondary/40 border border-border rounded-2xl">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <p className="font-medium text-foreground">Based in Meerut, Uttar Pradesh</p>
          </div>
          <div className="flex items-center gap-4 p-6 bg-secondary/40 border border-border rounded-2xl">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Truck className="w-6 h-6 text-primary" />
            </div>
            <p className="font-medium text-foreground">Serving e-commerce sellers across India</p>
          </div>
        </div>
      </section>

      {/* PLATFORMS WE SUPPORT */}
      <section className="py-12 border-y border-border/50 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-6">Packaging options for sellers on</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-bold font-display text-gray-800">AMAZON</span>
            <span className="text-2xl font-bold font-display text-blue-600">FLIPKART</span>
            <span className="text-2xl font-bold font-display text-pink-700">MEESHO</span>
            <span className="text-2xl font-bold font-display text-purple-600">MYNTRA</span>
          </div>
        </div>
      </section>

      {/* SELLER SECTIONS */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display mb-4">Tailored for Your Marketplace</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Compare packaging options against your platform’s current seller requirements.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl border border-orange-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col">
              <div className="w-full h-56 overflow-hidden relative">
                <img loading="lazy" src={`${import.meta.env.BASE_URL}images/amazon_packaging.jpg`} alt="Amazon Packaging" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 relative z-10 flex-grow flex flex-col bg-white">
                <h3 className="text-2xl font-bold text-orange-700 mb-4 font-display">Packaging for Amazon Sellers</h3>
                <p className="text-muted-foreground mb-8 flex-grow">Compare courier bags, 4x6 shipping labels and corrugated boxes for Amazon orders.</p>
                <Button asChild variant="outline" className="border-orange-200 text-orange-700 hover:bg-orange-50 hover:text-orange-700 w-fit">
                  <Link href="/products?tag=amazon-sellers">Shop Now <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col">
              <div className="w-full h-56 overflow-hidden relative">
                <img loading="lazy" src={`${import.meta.env.BASE_URL}images/flipkart_packaging.jpg`} alt="Flipkart Packaging" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 relative z-10 flex-grow flex flex-col bg-white">
                <h3 className="text-2xl font-bold text-blue-600 mb-4 font-display">Packaging for Flipkart Sellers</h3>
                <p className="text-muted-foreground mb-8 flex-grow">Explore poly bubble mailers, corrugated boxes and BOPP tapes for Flipkart orders.</p>
                <Button asChild variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 w-fit">
                  <Link href="/products?tag=flipkart-sellers">Shop Now <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-pink-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col">
              <div className="w-full h-56 overflow-hidden relative">
                <img loading="lazy" src={`${import.meta.env.BASE_URL}images/meesho_packaging.jpg`} alt="Meesho Packaging" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 relative z-10 flex-grow flex flex-col bg-white">
                <h3 className="text-2xl font-bold text-pink-700 mb-4 font-display">Packaging for Meesho Sellers</h3>
                <p className="text-muted-foreground mb-8 flex-grow">Cost-effective plain courier bags and tapes designed for Meesho sellers shipping fashion and lifestyle products.</p>
                <Button asChild variant="outline" className="border-pink-200 text-pink-700 hover:bg-pink-50 hover:text-pink-700 w-fit">
                  <Link href="/products?tag=meesho-sellers">Shop Now <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY INFO */}
      <section className="py-20 bg-background border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold font-display text-center mb-12">Delivery Across India</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Dispatch Planning</h4>
              <p className="text-muted-foreground">Ask for the estimated dispatch date from Meerut before you order.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Pan-India Transport</h4>
              <p className="text-muted-foreground">Share your delivery city to check service availability and transport costs.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <InfinityIcon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Bulk Order Ready</h4>
              <p className="text-muted-foreground">Share your quantity and deadline so we can check stock and production time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="about" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Why Partner with {config.COMPANY_NAME}?</h2>
              <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                We supply packaging to eCommerce sellers in Meerut and across North India. Your packaging is often the first physical touchpoint with your customer.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Truck, title: "Dispatch Estimates", desc: "Check lead times for standard and custom orders." },
                  { icon: ShieldCheck, title: "Packaging Specifications", desc: "Ask about box strength, material and bag thickness." },
                  { icon: Zap, title: "B2B Pricing", desc: "Request wholesale rates for your order quantity." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-1">{feature.title}</h4>
                      <p className="text-primary-foreground/70">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/custom-packaging" className="block rounded-3xl bg-orange-50 p-8 text-primary">
              <img loading="lazy" className="mix-blend-multiply w-3/4 mx-auto mb-6" src={import.meta.env.BASE_URL + "images/showcase.webp"} alt="Custom packaging mockup"/>
              <h3 className="font-display font-bold text-2xl mb-2">Put your brand on every shipment</h3>
              <p>Explore logo printing on bags, boxes and tapes.</p>
              <span className="flex items-center gap-2 mt-5 text-orange-700 font-bold">Explore custom packaging <ArrowRight size={18}/></span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Got questions? We've got answers.</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left text-lg font-semibold">How do I place an order?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                Add products to your cart on this website and click "Request WhatsApp Quote". Enter your delivery city, review the consent notice, then open WhatsApp and press Send. We will confirm the final pricing and delivery options there.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left text-lg font-semibold">Do you supply custom printed packaging?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                Yes, we offer custom branding on courier bags, tapes, and boxes for bulk orders. Please use the "Bulk Inquiry" button to discuss your specific requirements and minimum order quantities for custom prints.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left text-lg font-semibold">Where are you located and where do you ship?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                We are located in Meerut, Uttar Pradesh. We supply locally and can ship across India using trusted transport partners. Shipping costs are calculated based on actual weight and destination.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left text-lg font-semibold">What are the Minimum Order Quantities (MOQ)?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                MOQs vary by product. Standard courier bags usually start at 1000 pieces, while corrugated boxes might start at 100 or 200 pieces. The specific MOQ for each item is listed on its product page.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left text-lg font-semibold">Are your products accepted by Amazon and Flipkart?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                Marketplace rules vary by product and fulfilment method. Check current Amazon, Flipkart or Meesho requirements against the specifications before ordering. PackFolio is an independent supplier.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

    </Layout>
  );
}