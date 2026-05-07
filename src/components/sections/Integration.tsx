import { Check } from 'lucide-react';

function GreenCheck({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
      <span>{children}</span>
    </li>
  );
}

export default function Integration() {
  return (
    <section id="integrate" className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Integration
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Plug in. Don’t reinvent.
        </h2>
        <p className="text-[#3C4A66] text-lg max-w-2xl mb-14">
          Offer Bitcoin option contracts in your wallet by Integrating with our REST API. Minimal
          new cryptography to write, the wallet signs things it already knows how to sign.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Wallet implements — dark card */}
          <div className="bg-[#0B1220] rounded-md p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-[#F7931A]/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-[#F7931A]" />
              </div>
              <h3
                className="font-bold text-[#E8ECF5] text-lg"
                style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
              >
                Wallet implements
              </h3>
            </div>
            <ul className="space-y-3 text-[#B7C0D4]">
              <GreenCheck>Order book / order status UI</GreenCheck>
              <GreenCheck>Funding pubkey &amp; UTXO selection</GreenCheck>
              <GreenCheck>Local signing of CET adaptor sigs</GreenCheck>
              <GreenCheck>Local signing of refund + funding inputs</GreenCheck>
              <GreenCheck>Bearer-token auth on coordinator API</GreenCheck>
            </ul>
          </div>

          {/* Coordinator handles — light card */}
          <div className="bg-[#F4F6FB] border border-[#E2E6EE] rounded-md p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-[#F7931A]/10 flex items-center justify-center">
                <Check className="w-4 h-4 text-[#F7931A]" />
              </div>
              <h3
                className="font-bold text-[#0B1220] text-lg"
                style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
              >
                Coordinator handles
              </h3>
            </div>
            <ul className="space-y-3 text-[#3C4A66]">
              <GreenCheck>Order book matching</GreenCheck>
              <GreenCheck>Building Offer / Accept / Sign messages</GreenCheck>
              <GreenCheck>Payout curve + full CET set generation</GreenCheck>
              <GreenCheck>Validation of adaptor signatures and DLEQs</GreenCheck>
              <GreenCheck>Atomic broadcast + settlement pipeline</GreenCheck>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
