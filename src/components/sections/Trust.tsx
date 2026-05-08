import { Check, X } from 'lucide-react';

export default function Trust() {
  return (
    <section id="trust" className="bg-[#0B1220] py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Trust Model
        </p>
        <h2
          className="font-bold text-[#E8ECF5] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          What ColdPay does (and does not) do.
        </h2>
        <p className="italic text-[#6B7894] text-lg mb-14">
          This is the section your security team will read first. Read it.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* DOES */}
          <div className="border border-[#2A3554] rounded-md p-8 bg-[#1A2540]">
            <h3 className="text-[#F7931A] font-bold text-lg mb-6">DOES</h3>
            <ul className="space-y-4">
              {[
                'Build DLC-spec compliant messages',
                'Propose payout curves (which the wallet must verify)',
                'Validate parties signatures, broadcast txs',
                'Watch the oracle and broadcast winning CETs',
              ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[#B7C0D4]">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
            </ul>
          </div>

          {/* DOES NOT */}
          <div className="border border-[#2A3554] rounded-md p-8 bg-[#1A2540]">
            <h3 className="text-[#F7931A] font-bold text-lg mb-6">DOES NOT</h3>
            <ul className="space-y-4">
              {[
                'Take custody of user funds',
                'Sign on behalf of users (no private keys, ever)',
                'Modify contract terms after the parties have signed',
                'Operate on margin: both parties post full collateral upfront, no liquidation risk',
              ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[#B7C0D4]">
                <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
