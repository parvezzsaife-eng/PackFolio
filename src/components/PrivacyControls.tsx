import { useCart } from "@/context/CartContext";

export function CartPreference() {
  const { remember, setRemember, storageError } = useCart();
  return <div className="my-5 text-sm text-slate-800 bg-slate-100 rounded-xl p-4">
    <label className="flex items-start gap-3 cursor-pointer">
      <input type="checkbox" className="mt-0.5 w-4 h-4 shrink-0" checked={remember} onChange={e => setRemember(e.target.checked)} />
      Remember my cart on this browser for future visits
    </label>
    {storageError && <p role="alert">Storage unavailable. Check your browser settings to manage saved data.</p>}
    <a className="underline inline-block mt-2" href="/cookies" target="_blank" rel="noopener noreferrer">Storage details (new tab)</a>
  </div>;
}

export function InquiryConsent() {
  return <div className="text-sm leading-5 text-slate-800 space-y-2">
    <label className="flex gap-3 items-start cursor-pointer">
      <input required type="checkbox" className="w-5 h-5 mt-1 shrink-0" />
      I agree to share this draft with WhatsApp when it opens and allow PackFolio to use my message to answer this request.
    </label>
    <p>Review the draft and press Send in WhatsApp. Leave out sensitive details. <a className="underline" href="/privacy" target="_blank" rel="noopener noreferrer">Privacy policy (new tab)</a></p>
  </div>;
}
