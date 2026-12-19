import type { Product } from "@/data/products";

export function sellingUnit(product: Product) {
  if (product.unit) return product.unit;
  return product.priceRange.includes("per roll") ? "rolls" : "pcs";
}
