import { useState } from "react";
import { MessageCircle, ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { config } from "@/config";

import { marketplaceBags as bags, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { orderLine } from "@/utils/whatsapp";

function BagCard({ bag, single, initialSize }: { bag: typeof bags[number]; single: boolean; initialSize?: string }) {
  const { product } = bag;
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [size, setSize] = useState(initialSize ?? "");
  const [amount, setAmount] = useState("1");
  const quantity = Number(amount);
  const valid = !!size && Number.isSafeInteger(quantity) && quantity > 0;
  const message = "Hello PackFolio, please quote this order:\n\n" +
    orderLine({ product, selectedSize: size, quantity }) +
    "\n\nPlease confirm pieces per packet, minimum order, price and delivery.";
  const [detail, setDetail] = useState(false);
  const id = bag.brand.toLowerCase();
  const image = import.meta.env.BASE_URL + "images/products/" + id;
  return <article className={"flex flex-col bg-white rounded-2xl border shadow-sm overflow-hidden " + (single ? "md:col-span-full md:grid md:grid-cols-2 md:items-center" : "")}>
    <Dialog onOpenChange={() => setDetail(false)}>
      <DialogTrigger className="group relative w-full block cursor-zoom-in focus-visible:outline-offset-[-4px]" aria-label={"View " + bag.brand + " bag photos"}>
        <img src={image + ".webp"} loading="lazy" alt={bag.brand + " " + product.type.toLowerCase()} className="h-56 w-full object-contain motion-safe:group-hover:scale-105 transition-transform" />
        <ZoomIn className="absolute right-4 bottom-3 text-slate-600" size={20}/>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-auto max-w-xl">
        <DialogTitle>{bag.brand} Courier Bags</DialogTitle>
        <DialogDescription>Sample photos from Euphoria Packaging. Confirm the design and size before ordering.</DialogDescription>
        <img className="w-full h-[48dvh] object-contain" src={image + (detail ? "-detail" : "") + ".webp"} alt={bag.brand + " courier bag — " + (detail ? bag.detail : "angled view")} />
        <div className="flex justify-center gap-2">
          {["Bag overview", bag.detail].map((label, i) =>
            <button key={label} aria-pressed={detail === Boolean(i)} className="border rounded-lg text-sm p-3 aria-pressed:bg-primary aria-pressed:text-white" onClick={() => setDetail(Boolean(i))}>{label}</button>)}
        </div>
      </DialogContent>
    </Dialog>
    <div className="px-5 pb-6 pt-3 flex flex-col flex-1">
      <h3 className={"font-bold text-xl " + bag.color}>{bag.brand} Courier Bags</h3>
      <p className="text-sm text-muted-foreground mt-2 mb-4 flex-1">{product.type}</p>
      <select aria-label={product.name + " size in inches"} className="border rounded-lg w-full p-2 text-sm bg-white" value={size} onChange={e => setSize(e.target.value)}>
        <option value="" disabled>Select size (inches)</option>
        {product.sizes.map(value => <option key={value} value={value}>{value.replace("x", " × ")}</option>)}
      </select>
      <div className="flex items-center border rounded-lg my-3 text-sm">
        <button className="p-3 disabled:opacity-40" aria-label={"Decrease " + bag.brand + " packets"} disabled={quantity <= 1} onClick={() => setAmount(String(Math.max(1, Math.floor(quantity)-1)))}>−</button>
        <label className="flex items-center justify-center flex-1 gap-1">
          <input aria-label={bag.brand + " packet quantity"} type="number" min="1" step="1" inputMode="numeric" className="w-16 min-w-0 text-center font-semibold" value={amount} onChange={e => setAmount(e.target.value)}/>
          {quantity === 1 ? "packet" : "packets"}
        </label>
        <button className="p-3" aria-label={"Increase " + bag.brand + " packets"} onClick={() => setAmount(String(Math.max(1, Math.floor(quantity)+1)))}>+</button>
      </div>
      {(!Number.isSafeInteger(quantity) || quantity < 1) && <p role="alert" className="text-red-700 text-sm">Enter a whole number of packets above zero.</p>}
      <button disabled={!valid} className="rounded-lg bg-primary text-white p-3 font-semibold disabled:opacity-50 text-sm" onClick={() => {
        addToCart(product, size, quantity);
        toast({title: "Added to Cart", description: product.name + " · " + size + " in · " + quantity + (quantity === 1 ? " packet" : " packets")});
      }}>Add to Cart</button>
      <a aria-disabled={!valid} href={valid ? "https://wa.me/91" + config.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message) : undefined} target="_blank" rel="noopener noreferrer" className="flex justify-center items-center gap-2 mt-2 rounded-lg p-3 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white aria-disabled:opacity-50">
        <MessageCircle size={17}/> Order on WhatsApp
      </a>
    </div>
  </article>;
}

export function MarketplaceBags({ matches, selectedSizes = [] }: { matches?: Product[]; selectedSizes?: string[] }) {
  const visible = bags.filter(bag => !matches || matches.includes(bag.product));
  if (!visible.length) return null;
  return <section className="bg-secondary/30 border-b">
    <div className="px-3 py-6 mb-6">
      <h2 className="text-3xl font-display font-bold text-primary">Marketplace courier bags</h2>
      <p className="text-muted-foreground mt-2 mb-6">Sold by the packet. Select a photo to see both views. Confirm packet contents, minimums and pricing on WhatsApp.</p>
      <div className="grid md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {visible.map(bag => <BagCard key={bag.brand + selectedSizes.join(",")} initialSize={selectedSizes.length === 1 ? selectedSizes[0] : undefined} bag={bag} single={visible.length === 1}/>)}
      </div>
    </div>
  </section>;
}
