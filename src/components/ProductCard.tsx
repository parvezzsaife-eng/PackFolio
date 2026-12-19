import { sellingUnit } from "@/utils/order";
import { useState } from "react";
import { Link } from "wouter";
import { type Product } from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
  initialSize?: string;
}

export function ProductCard({ product, initialSize }: ProductCardProps) {
  const [size, setSize] = useState(initialSize ?? (product.sizes.length === 1 ? product.sizes[0] : ""));
  const [quantity, setQuantity] = useState(product.moq);
  const { addToCart } = useCart();
  const { toast } = useToast();
  // Extract main image or use placeholder
  const imageSrc = product.image.replace(/\.\w+$/, ".webp");

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!size) return;
    addToCart(product, size, quantity);
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} (${size}) added.`,
    });
  };

  return (
    <div className="shop-tile group flex flex-col bg-card rounded-2xl border border-border/50 overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full">
      
      {/* Image Section */}
      <Link href={`/products/${product.categoryId}/${product.id}`} className="relative aspect-[4/3] bg-secondary/30 overflow-hidden block">
        <img 
          src={imageSrc} 
          alt={product.name}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 items-start">
          {product.tags.includes('amazon-sellers') && (
            <Badge variant="secondary" className="bg-orange-100 text-orange-800 hover:bg-orange-100 border-none shadow-sm text-[10px]">
              For Amazon sellers
            </Badge>
          )}
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-xs text-muted-foreground font-medium mb-2 uppercase tracking-wider">
          {product.id === "cb-eco-03" ? "Material verification required" : product.type}
        </div>
        
        <Link href={`/products/${product.categoryId}/${product.id}`}>
          <h3 className="font-display font-semibold text-lg text-foreground mb-1 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
            {product.name}
          </h3>
          <span className="text-primary text-xs font-medium mb-3 inline-block hover:underline">View Details →</span>
        </Link>
        
        <div className="flex items-center gap-1 mb-4 text-sm text-muted-foreground">
          <ShoppingBag className="w-4 h-4" />
          <span>MOQ: <strong className="text-foreground">{product.moq} {sellingUnit(product)}</strong></span>
        </div>

        <div className="mt-auto pt-4 border-t border-border/50 flex flex-col gap-4">
          <p className="font-semibold text-primary">{product.priceRange}</p>
          <select className="w-full rounded-lg border p-2 text-sm bg-white" aria-label={`Size for ${product.name}`} value={size} onChange={e => setSize(e.target.value)}>
            <option disabled value="">Select size</option>
            {product.sizes.map(value => <option key={value}>{value}</option>)}
          </select>
          <div className="flex items-center justify-between border rounded-lg">
            <button aria-label="Decrease quantity" disabled={quantity <= product.moq} className="p-3 disabled:opacity-30" onClick={() => setQuantity(quantity - product.moq)}><Minus size={16}/></button>
            <span key={quantity} className="quantity-feedback text-sm font-medium">{quantity} {sellingUnit(product)}</span>
            <button aria-label="Increase quantity" className="p-3" onClick={() => setQuantity(quantity + product.moq)}><Plus size={16}/></button>
          </div>
          <Button disabled={!size} onClick={handleAddToCart} className="w-full h-11">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
