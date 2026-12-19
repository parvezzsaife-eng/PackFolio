import { Link } from "wouter";
import { ArrowUpRight, Quote } from "lucide-react";
import { marketplaceBags } from "@/data/products";
import { testimonials } from "@/data/testimonials";

const themes: Record<string, string> = {
  Meesho: "bg-pink-300",
  Amazon: "bg-orange-300",
  Flipkart: "bg-sky-300",
};

export function SellerGuide() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-4" aria-labelledby="seller-guide">
      <p className="text-orange-700 text-xs uppercase font-bold tracking-[.16em] mb-3">For marketplace sellers</p>
      <div className="flex flex-wrap justify-between items-end gap-3 mb-7">
        <h2 id="seller-guide" className="text-primary text-3xl md:text-4xl font-bold tracking-tight">Where do you sell?</h2>
        <p className="text-muted-foreground max-w-md">Pick your marketplace to find courier bags, compare sizes and restock for your next dispatch.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {marketplaceBags.map(({brand, product}) => (
          <Link key={brand} href={"/products?tag=" + product.tags[0]}
            className="group relative isolate overflow-hidden rounded-3xl bg-primary text-white flex flex-col justify-end min-h-64 lg:min-h-80 p-6 lg:p-8">
            <img src={import.meta.env.BASE_URL + "images/" + brand.toLowerCase() + "_packaging.jpg"}
              alt="" loading="lazy" className="absolute inset-0 -z-20 w-full h-full object-cover motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105"/>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent"/>
            <div className={"w-10 h-1 rounded-full mb-3 " + themes[brand]}/>
            <h3 className="text-3xl font-bold">{brand}</h3>
            <p className="text-sm mt-2 text-slate-100">{product.sizes.length} bag sizes · {product.sizes[0]} to {product.sizes.at(-1)} in</p>
            <span className="mt-5 flex justify-between items-center border-t border-white/40 pt-4 text-sm font-semibold">
              Explore {brand} packaging
              <ArrowUpRight aria-hidden className={"rounded-full p-2 w-9 h-9 text-primary shrink-0 motion-safe:transition-transform group-hover:rotate-45 " + themes[brand]}/>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SellerTestimonials() {
  const preview = !testimonials.length;
  if (preview && !import.meta.env.DEV) return null;
  const entries = import.meta.env.DEV && preview ? [
    { quote: "I could compare bag sizes before placing my next order.", seller: "Meesho seller" },
    { quote: "I put all my sizes in one cart and sent one WhatsApp message.", seller: "Amazon seller" },
    { quote: "The packet count made it easier to plan my next restock.", seller: "Flipkart seller" },
  ] : testimonials;
  return (
    <section className="bg-orange-50/60 py-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <h2 className="text-primary text-3xl font-bold mb-6">What sellers say</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {entries.map(({quote, seller}, i) => (
            <figure key={i} className="flex flex-col p-7 bg-white rounded-2xl border border-orange-100">
              <Quote aria-hidden className="text-orange-600 mb-5"/>
              {import.meta.env.DEV && preview && <span className="text-xs text-orange-800 font-semibold mb-2">Preview only · Sample testimonial</span>}
              <blockquote className="flex-1 text-lg leading-relaxed text-primary">{quote}</blockquote>
              <figcaption className="mt-5 font-semibold text-sm text-slate-600">{seller}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

