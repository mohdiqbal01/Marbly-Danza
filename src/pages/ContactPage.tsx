import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, COURSE_INFO } from '../data/marblyData';
import ResilientImage from '../components/ResilientImage';

type FulfillmentMethod = 'pickup' | 'cod';

export default function ContactPage() {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [quantity, setQuantity] = useState(2);
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [pickupSpot, setPickupSpot] = useState(CONTACT_INFO.pickupPoints[0]);
  const [codLocation, setCodLocation] = useState('1Borneo (Tower A / B / C)');
  const [notes, setNotes] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    orderCode: string;
    messageText: string;
    totalRm: number;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const unitTotal = quantity * COURSE_INFO.pricePerBoxRm;
  const deliveryFee = fulfillment === 'cod' ? CONTACT_INFO.codDeliveryFeeRm : 0;
  const grandTotal = unitTotal + deliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim() || 'UMS Customer';
    const cleanPhone = customerPhone.trim() || 'Not provided';
    const locationLine =
      fulfillment === 'pickup'
        ? `Self-Pickup (${pickupSpot})`
        : `Cash on Delivery / COD (${codLocation})`;

    const orderCode = `MD-${String(Date.now()).slice(-4)}`;
    const messageLines = [
      `Hi Marbly Danza! I would like to order Kek Batik (${orderCode}):`,
      `- Name: ${cleanName}`,
      `- Contact: ${cleanPhone}`,
      `- Quantity: ${quantity} box(es) x RM${COURSE_INFO.pricePerBoxRm} (4 slices/box)`,
      `- Fulfillment: ${locationLine}`,
      `- Total Payable: RM${grandTotal.toFixed(2)}`,
      notes.trim() ? `- Notes: ${notes.trim()}` : '',
    ].filter(Boolean);

    setSubmittedReceipt({
      orderCode,
      messageText: messageLines.join('\n'),
      totalRm: grandTotal,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedReceipt) return;
    try {
      await navigator.clipboard.writeText(submittedReceipt.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Page Header */}
        <div className="pb-8 border-b border-[#E5DDD5] space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-[#8B4513]">Contact & Ordering</div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E1916]">
            Order Kek Batik or Reach Group 1
          </h1>
          <p className="text-sm sm:text-base text-[#574B44]">
            Place an instant box order for self-pickup or Cash on Delivery (COD) around UMS and
            1Borneo Hypermall, or connect with Marbly Danza on social media.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Interactive Order Form */}
          <div className="lg:col-span-7 bg-white border border-[#E5DDD5] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#1E1916]">
                Quick Order Builder (RM4 / Box)
              </h2>
              <p className="text-sm text-[#574B44]">
                Confirming your details prepares a pre-filled WhatsApp message for instant verification
                with our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="customer-name" className="block text-xs font-semibold text-[#1E1916]">
                    Your Name
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aina Sofea"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED5CC] rounded-md focus:outline-none focus:border-[#8B4513]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="customer-phone" className="block text-xs font-semibold text-[#1E1916]">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 011-xxxx-xxxx"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED5CC] rounded-md focus:outline-none focus:border-[#8B4513]"
                  />
                </div>
              </div>

              {/* Box Quantity Stepper */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#1E1916]">
                  Number of Boxes (4 slices per box · RM4.00 each)
                </span>
                <div className="flex items-center justify-between bg-[#FAF8F5] border border-[#DED5CC] rounded-md px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded bg-white border border-[#DED5CC] font-semibold text-[#1E1916] hover:bg-[#F3EFEA] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-mono text-base font-semibold tabular-nums w-8 text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(30, q + 1))}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded bg-white border border-[#DED5CC] font-semibold text-[#1E1916] hover:bg-[#F3EFEA] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <div className="font-mono text-sm font-semibold text-[#1E1916] tabular-nums">
                    RM {unitTotal.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Fulfillment Toggle */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#1E1916]">
                  Collection Method
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFE9E1] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'bg-white text-[#1E1916] shadow-sm'
                        : 'text-[#574B44] hover:text-[#1E1916]'
                    }`}
                  >
                    Self-Pickup (Free)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('cod')}
                    className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      fulfillment === 'cod'
                        ? 'bg-white text-[#1E1916] shadow-sm'
                        : 'text-[#574B44] hover:text-[#1E1916]'
                    }`}
                  >
                    Cash on Delivery (+RM1)
                  </button>
                </div>
              </div>

              {fulfillment === 'pickup' ? (
                <div className="space-y-1.5">
                  <label htmlFor="pickup-spot" className="block text-xs font-semibold text-[#1E1916]">
                    Select Campus Self-Pickup Point
                  </label>
                  <select
                    id="pickup-spot"
                    value={pickupSpot}
                    onChange={(e) => setPickupSpot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED5CC] rounded-md focus:outline-none focus:border-[#8B4513]"
                  >
                    {CONTACT_INFO.pickupPoints.map((spot) => (
                      <option key={spot} value={spot}>
                        {spot}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label htmlFor="cod-zone" className="block text-xs font-semibold text-[#1E1916]">
                    COD Delivery Zone (UMS & 1Borneo)
                  </label>
                  <select
                    id="cod-zone"
                    value={codLocation}
                    onChange={(e) => setCodLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED5CC] rounded-md focus:outline-none focus:border-[#8B4513]"
                  >
                    <option value="1Borneo (Tower A / B / C)">1Borneo (Tower A / B / C)</option>
                    <option value="UMS — KKN (Kolej Kediaman Nilam)">
                      UMS — KKN (Kolej Kediaman Nilam)
                    </option>
                    <option value="UMS — KKTF / KKTM / KKTPAR">UMS — KKTF / KKTM / KKTPAR</option>
                    <option value="UMS — KKAKF / Sulaman Area">UMS — KKAKF / Sulaman Area</option>
                  </select>
                  <p className="text-xs text-[#78685E]">
                    Note: For COD orders, please be available on time at your agreed drop-off spot.
                  </p>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="order-notes" className="block text-xs font-semibold text-[#1E1916]">
                  Preferred Time or Block Details (Optional)
                </label>
                <input
                  id="order-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Tower B Lobby at 5:00 PM"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED5CC] rounded-md focus:outline-none focus:border-[#8B4513]"
                />
              </div>

              <div className="pt-4 border-t border-[#E5DDD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#78685E]">Total Payable</div>
                  <div className="font-mono text-2xl font-semibold text-[#1E1916] tabular-nums">
                    RM {grandTotal.toFixed(2)}
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#8B4513] rounded-md hover:bg-[#72380F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Confirm & Prepare WhatsApp Order
                </button>
              </div>
            </form>

            {/* Generated Order Receipt & WhatsApp Send */}
            {submittedReceipt && (
              <div className="bg-[#FAF8F5] border border-[#DED5CC] rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-[#1E1916]">
                    Order Summary Ready · {submittedReceipt.orderCode}
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#8B4513] tabular-nums">
                    RM {submittedReceipt.totalRm.toFixed(2)}
                  </span>
                </div>

                <pre className="text-xs font-mono text-[#574B44] whitespace-pre-wrap bg-white border border-[#E5DDD5] rounded-md p-3.5">
                  {submittedReceipt.messageText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
                      submittedReceipt.messageText
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1E1916] rounded-md hover:bg-[#342B26] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp ({CONTACT_INFO.phoneDisplay})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#1E1916] bg-white border border-[#DED5CC] rounded-md hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#8B4513]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy Order Text'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Official Channels & Order Poster */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5DDD5] rounded-xl p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-[#1E1916]">
                Official Communication Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8B4513] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-[#1E1916]">WhatsApp & Hotline</div>
                    <a
                      href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[#8B4513] hover:underline"
                    >
                      {CONTACT_INFO.phoneDisplay} ({CONTACT_INFO.whatsappDisplay})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8B4513] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-[#1E1916]">Pickup & COD Coverage</div>
                    <div className="text-[#574B44]">
                      Lobby Tower A, Kafe TPAR, Depan Block KN, FST, and UMS / 1Borneo residential
                      blocks.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F3EFEA] space-y-2.5">
                <div className="text-xs font-semibold text-[#78685E]">Social Media Platforms</div>
                <div className="grid grid-cols-1 gap-2">
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DDD5] rounded-md hover:border-[#8B4513] transition-colors"
                  >
                    <span>
                      Instagram · <strong className="text-[#1E1916]">{CONTACT_INFO.instagramHandle}</strong>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#78685E]" />
                  </a>

                  <a
                    href={CONTACT_INFO.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DDD5] rounded-md hover:border-[#8B4513] transition-colors"
                  >
                    <span>
                      TikTok · <strong className="text-[#1E1916]">{CONTACT_INFO.tiktokHandle}</strong>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#78685E]" />
                  </a>

                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DDD5] rounded-md hover:border-[#8B4513] transition-colors"
                  >
                    <span>
                      Facebook · <strong className="text-[#1E1916]">Marbly Danza Page</strong>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#78685E]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E5DDD5] rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold text-[#78685E]">
                Official Order & QR Poster
              </div>
              <ResilientImage
                src="/images/poster-order.png"
                alt="Marbly Danza Kek Batik RM4/Box official order poster with WhatsApp QR"
                className="w-full rounded-lg border border-[#F3EFEA]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
