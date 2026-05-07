import { ArrowLeftRight, ArrowDown, ArrowUp } from 'lucide-react';

export default function Coordinator() {
  return (
    <section id="how" className="bg-[#0B1220] py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Our Approach
        </p>
        <h2
          className="font-bold text-[#E8ECF5] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          A coordinator: trustless, but useful.
        </h2>
        <p className="text-[#B7C0D4] text-lg max-w-2xl mb-16">
          Sits between the parties. Handles the protocol machinery. Never touches the keys.
        </p>

        {/* Architecture diagram */}
        <div className="flex flex-col items-center gap-0">
          {/* Top row: Maker, Coordinator, Taker */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 w-full">
            {/* Maker wallet */}
            <div className="border border-[#2A3554] rounded-md px-6 py-4 text-center min-w-[140px] bg-[#1A2540]">
              <p className="text-xs uppercase tracking-widest text-[#6B7894] mb-1">Wallet</p>
              <p className="font-semibold text-[#E8ECF5]">Maker</p>
            </div>

            {/* Arrow left-right (desktop) / down (mobile) */}
            <div className="md:mx-4 flex items-center text-[#F7931A]">
              <span className="md:hidden"><ArrowDown className="w-5 h-5" /></span>
              <span className="hidden md:inline"><ArrowLeftRight className="w-5 h-5" /></span>
            </div>

            {/* Coordinator */}
            <div className="border-2 border-[#F7931A] rounded-md px-8 py-5 text-center min-w-[180px] bg-[#1A2540]">
              <p className="text-xs uppercase tracking-widest text-[#F7931A] mb-1">ColdPay</p>
              <p className="font-bold text-[#E8ECF5] text-lg">Coordinator</p>
            </div>

            {/* Arrow left-right (desktop) / down (mobile) */}
            <div className="md:mx-4 flex items-center text-[#F7931A]">
              <span className="md:hidden"><ArrowDown className="w-5 h-5" /></span>
              <span className="hidden md:inline"><ArrowLeftRight className="w-5 h-5" /></span>
            </div>

            {/* Taker wallet */}
            <div className="border border-[#2A3554] rounded-md px-6 py-4 text-center min-w-[140px] bg-[#1A2540]">
              <p className="text-xs uppercase tracking-widest text-[#6B7894] mb-1">Wallet</p>
              <p className="font-semibold text-[#E8ECF5]">Taker</p>
            </div>
          </div>

          {/* Down arrow from coordinator */}
          <div className="flex justify-center my-3 text-[#F7931A]">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* Bottom row: Bitcoin + Oracle */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="border border-[#2A3554] rounded-md px-6 py-4 text-center min-w-[160px] bg-[#1A2540]">
              <p className="font-semibold text-[#E8ECF5] mb-1">Bitcoin network</p>
              <p className="text-xs text-[#6B7894]">Funding &amp; settlement</p>
            </div>

            <div className="border border-[#2A3554] rounded-md px-6 py-4 text-center min-w-[160px] bg-[#1A2540] relative">
              <p className="font-semibold text-[#E8ECF5] mb-1">Oracle</p>
              <p className="text-xs text-[#6B7894]">Attests to outcome at expiry</p>
              {/* Up arrow from Oracle to coordinator */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[#F7931A]">
                <ArrowUp className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        <p className="text-center italic text-[#F7931A] mt-12 text-sm">
          Never holds keys. Never signs for users. Never blocks settlement.
        </p>
      </div>
    </section>
  );
}
