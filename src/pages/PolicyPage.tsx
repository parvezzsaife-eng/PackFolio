import { Layout } from "@/components/Layout";
import { pages } from "@/data/siteUrls";
import { SEO } from "@/components/SEO";
import { CartPreference } from "@/components/PrivacyControls";
import { config } from "@/config";

type Policy = { path: string; title: string; sections: [string, string][] };

export const policies: Policy[] = [
  {
    path: pages.privacy, title: "Privacy Policy",
    sections: [
      ["What you share", "You can browse without an account. Quote requests can include products, sizes, quantities, delivery city, name, business and notes. Leave out payment details, identity documents and confidential information."],
      ["How WhatsApp works", "We put your request into a WhatsApp link on this device. Opening it passes the draft to WhatsApp before you send it. The link may appear in browser history. PackFolio receives your message and WhatsApp contact details when you press Send. WhatsApp applies its own privacy terms. You can also contact us by phone or email."],
      ["How information is used", "We use inquiries to discuss requirements, prepare quotes, coordinate orders and resolve issues. Delivery may require sharing address and contact information with a transport provider. An inquiry is not permission for promotional messages."],
      ["Storage and your choices", "The storefront does not save form fields to a customer database. Our hosting service can receive IP addresses and request details when serving pages. Clearing your cart does not erase messages or order records. Contact us below for access, correction, deletion, withdrawal of consent or a complaint. Some records may need to be retained for legal obligations."]
    ]
  },
  {
    path: pages.cookies, title: "Cookie Policy & Storage Settings",
    sections: [
      ["Essential storage", "The storefront keeps your cart in this tab by default using session storage. It stores product identifiers, sizes and quantities. Clearing the cart removes these items. If your browser blocks storage, the cart may last only until you refresh."],
      ["Optional storage", "Remembering your cart uses local storage until you switch it off or clear site data. Turning it off removes the saved copy and keeps the current tab’s cart. On your first visit after this update, an older saved cart moves to this tab unless you opt in again. Avoid saving a cart on shared devices."],
      ["Tracking and external services", "The storefront does not set advertising or analytics cookies or run visitor analytics. Fonts and images load from this site. Google Maps and WhatsApp open only when you follow their links. Their sites may use their own cookies."]
    ]
  },
  {
    path: pages.terms, title: "Terms & Conditions",
    sections: [
      ["Requesting a quote", "PackFolio supplies packaging from Meerut, India. Adding items or opening WhatsApp does not confirm an order or take payment. Check availability, sizes, minimum quantities, taxes, freight, final price and delivery estimates in writing before agreeing to buy."],
      ["Specifications and artwork", "Images, including generated warehouse and packaging illustrations, are examples. Confirm materials, dimensions, print proofs and permitted tolerances before production. Only share artwork you have permission to use."],
      ["Marketplace references", "Platform names identify possible uses and do not imply endorsement or approval. Check your current seller requirements before ordering."],
      ["Changes and rights", "Ask for the cancellation, return and refund conditions for your quote before payment. Nothing here limits rights that cannot be excluded under applicable law."]
    ]
  },
  {
    path: pages.refunds, title: "Refunds & Cancellations",
    sections: [
      ["Before confirmation", "You can edit or abandon a quote request without a website charge. Ask us to confirm the applicable cancellation window, return costs and refund arrangements in writing before accepting a quote."],
      ["Changing or cancelling an order", "Contact us promptly with the order reference and requested change. For printed items, ask whether artwork has been approved or production has started, as this may affect the available options."],
      ["Damaged, missing or incorrect items", "Describe the problem and the affected quantity. Keep packaging and relevant photos if available. Contact us for return instructions before arranging shipment."],
      ["Refund requests", "Ask us to confirm eligibility, any collection or shipping costs, the refund amount, method and expected timing for your order. Applicable statutory remedies remain available."]
    ]
  }
];

export function PolicyPage({ policy }: { policy: Policy }) {
  return <Layout>
    <SEO title={policy.title + " | PackFolio"} path={policy.path} description={policy.sections[0][1]} />
    <article className="max-w-3xl mx-auto px-6 py-14 text-slate-700 leading-7 break-words">
      <h1 className="text-4xl text-primary font-bold">{policy.title}</h1>
      {policy.sections.map(([title, body]) => <section className="mt-8" key={title}>
        <h2 className="text-xl font-semibold text-primary mb-2">{title}</h2>
        <p>{body}</p>
      </section>)}
      {policy.path === "/cookies" && <CartPreference />}
      <h2 className="mt-10 font-semibold text-xl text-primary">Questions or complaints</h2>
      <p>{config.COMPANY_NAME} · {config.COMPANY_LOCATION}</p>
      <p><a className="underline" href={"mailto:" + config.EMAIL}>{config.EMAIL}</a> · <a className="underline" href={"tel:+91" + config.WHATSAPP_NUMBER}>+91 {config.WHATSAPP_NUMBER}</a></p>
      <p>{config.WORKING_HOURS} IST</p>
    </article>
  </Layout>;
}
