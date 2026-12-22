export const origin = "https://packfolio.in";

export const pages = {
  home: "/",
  products: "/products",
  about: "/about",
  bulk: "/bulk-inquiry",
  custom: "/custom-packaging",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  refunds: "/refunds",
};

export function categoryPath(id: string) {
  return pages.products + "/" + encodeURIComponent(id);
}

export function productPath(product: { categoryId: string; id: string }) {
  return categoryPath(product.categoryId) + "/" + encodeURIComponent(product.id);
}
