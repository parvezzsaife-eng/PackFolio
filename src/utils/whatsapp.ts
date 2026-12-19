import { sellingUnit } from "./order";
import { config } from "@/config";
import type { CartItem } from "@/context/CartContext";

export interface OrderDetails {
  name: string;
  city: string;
  businessName?: string;
  notes?: string;
}

export function orderLine(item: Pick<CartItem, "product" | "selectedSize" | "quantity">) {
  const { product, selectedSize, quantity } = item;
  const unit = product.unit && quantity === 1 ? "packet" : sellingUnit(product);
  return [
    product.name,
    ...(product.unit ? ["Type: " + product.type] : []),
    "Size: " + selectedSize + (product.unit ? " inches" : ""),
    "Quantity: " + quantity + " " + unit,
    "Ref ID: " + product.id,
  ].join("\n   ");
}

export function generateWhatsAppOrderUrl(items: CartItem[], details: OrderDetails): string {
  let message = `Hello ${config.COMPANY_NAME}, Please quote the following items:\n\n`;
  message += `*Customer Details*\n`;
  if (details.name.trim()) message += `Name: ${details.name}\n`;
  if (details.businessName) message += `Business: ${details.businessName}\n`;
  message += `City: ${details.city}\n\n`;

  message += `*Order Items*\n`;
  items.forEach((item, index) => {
    message += `${index + 1}. ${orderLine(item)}\n\n`;
  });

  if (details.notes) {
    message += `*Additional Notes:*\n${details.notes}\n\n`;
  }

  message += `Please share the best price and delivery details.`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/91${config.WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function generateBulkInquiryUrl(): string {
  const message = `Hello ${config.COMPANY_NAME}, I'm looking to place a bulk order for packaging materials. Can you please share your catalog and bulk pricing?`;
  return `https://wa.me/91${config.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
