import type { Product } from "@/data/products";

export function sellingUnit(product: Product) {
  return product.priceRange.includes("per roll") ? "rolls" : "pcs";
}
