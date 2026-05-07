import { Gavel } from 'lucide-react';

export default function WhyNow() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Why Now
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-14"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          The window is open.
        </h2>

        <div className="grid sm:grid-cols-3 gap-6">
          {/* Card 1: Custodial pressure */}
          <div className="bg-[#0B1220] border border-[#2A3554] rounded-md p-8 text-center">
            <div className="flex justify-center mb-6">
              <Gavel className="w-14 h-14 text-[#F7931A]" />
            </div>
            <h3
              className="font-bold text-[#E8ECF5] text-xl mb-4"
              style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
            >
              Custodial pressure
            </h3>
            <p className="text-[#B7C0D4] leading-relaxed">
              Account closures, KYC creep, and geofencing make centralized options exchanges
              riskier for users every quarter.
            </p>
          </div>

          {/* Card 2: Wallets need revenue */}
          <div className="bg-[#0B1220] border border-[#2A3554] rounded-md p-8 text-center">
            <div className="flex justify-center mb-6">
              <span
                className="text-[#F7931A] font-bold select-none"
                style={{
                  fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
                  fontSize: '6rem',
                  lineHeight: 1,
                }}
              >
                ₿
              </span>
            </div>
            <h3
              className="font-bold text-[#E8ECF5] text-xl mb-4"
              style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
            >
              Wallets need revenue
            </h3>
            <p className="text-[#B7C0D4] leading-relaxed">
              Self-custodial wallet teams want differentiation and a sustainable revenue stream
              beyond fees on simple sends.
            </p>
          </div>

          {/* Card 3: DLCs are ready */}
          <div className="bg-[#0B1220] border border-[#2A3554] rounded-md p-8 text-center">
            <div className="flex justify-center mb-6">
              <span
                className="text-[#F7931A] font-bold select-none"
                style={{
                  fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
                  fontSize: '6rem',
                  lineHeight: 1,
                }}
              >
                ✓
              </span>
            </div>
            <h3
              className="font-bold text-[#E8ECF5] text-xl mb-4"
              style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
            >
              DLCs are ready
            </h3>
            <p className="text-[#B7C0D4] leading-relaxed">
              The protocol is mature, oracles exist, and adaptor signatures are well-understood.
              The bottleneck is integration, that’s what we solve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
