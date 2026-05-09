import { ArrowLeftRight, ArrowDown, ArrowUp } from 'lucide-react';

function WalletBox({ label }: { label: string }) {
  return (
    <div className="border border-[#2A3554] rounded-md px-6 py-5 text-center min-w-[130px] bg-[#1A2540]">
      <p className="text-xs uppercase tracking-widest text-[#6B7894] mb-1">Wallet</p>
      <p className="font-semibold text-[#E8ECF5]">{label}</p>
    </div>
  );
}

function CoordinatorBox() {
  return (
    <div className="border-2 border-[#F7931A] rounded-md px-8 py-5 text-center bg-[#1A2540]">
      <p className="text-xs uppercase tracking-widest text-[#F7931A] mb-1">ColdPay</p>
      <p className="font-bold text-[#E8ECF5] text-lg">Coordinator</p>
    </div>
  );
}

function BottomBox({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex-1 border border-[#2A3554] rounded-md px-4 py-4 text-center bg-[#1A2540]">
      <p className="font-semibold text-[#E8ECF5] text-sm mb-1">{title}</p>
      <p className="text-xs text-[#6B7894]">{sub}</p>
    </div>
  );
}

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

        {/* ── DESKTOP diagram ───────────────────────────────────────────── */}
        {/*
          Layout: [Maker + →] [center column] [← + Taker]
          items-start ensures Maker/Taker tops align with the Coordinator top.
          Maker/Taker use items-center internally so the → icon centers on the box.
          The center column stacks Coordinator → arrows → bottom boxes in one
          flex-col, so ArrowDown sits exactly over Bitcoin and ArrowUp over Oracle.
        */}
        <div className="hidden md:flex items-start justify-center">

          {/* Left: Maker + horizontal arrow */}
          <div className="flex items-center gap-3">
            <WalletBox label="Maker" />
            <ArrowLeftRight className="w-5 h-5 text-[#F7931A] flex-shrink-0" />
          </div>

          {/* Center column */}
          <div className="flex flex-col">
            <CoordinatorBox />

            {/* Vertical arrows — flex-1 children mirror the bottom boxes below */}
            <div className="flex gap-4">
              <div className="flex-1 flex justify-center py-3">
                <ArrowDown className="w-5 h-5 text-[#F7931A]" />
              </div>
              <div className="flex-1 flex justify-center py-3">
                <ArrowUp className="w-5 h-5 text-[#F7931A]" />
              </div>
            </div>

            {/* Bottom boxes — flex-1 keeps widths equal and arrows above aligned */}
            <div className="flex gap-4">
              <BottomBox title="Bitcoin network" sub="Funding &amp; settlement" />
              <BottomBox title="Oracle" sub="Attests to outcome at expiry" />
            </div>
          </div>

          {/* Right: horizontal arrow + Taker */}
          <div className="flex items-center gap-3">
            <ArrowLeftRight className="w-5 h-5 text-[#F7931A] flex-shrink-0" />
            <WalletBox label="Taker" />
          </div>

        </div>

        {/* ── MOBILE diagram ────────────────────────────────────────────── */}
        <div className="md:hidden flex flex-col items-center gap-0">
          <WalletBox label="Maker" />
          <div className="py-2 text-[#F7931A]"><ArrowDown className="w-5 h-5" /></div>
          <CoordinatorBox />
          <div className="flex w-full max-w-xs gap-4">
            <div className="flex-1 flex justify-center py-2">
              <ArrowDown className="w-5 h-5 text-[#F7931A]" />
            </div>
            <div className="flex-1 flex justify-center py-2">
              <ArrowUp className="w-5 h-5 text-[#F7931A]" />
            </div>
          </div>
          <div className="flex w-full max-w-xs gap-4">
            <BottomBox title="Bitcoin network" sub="Funding &amp; settlement" />
            <BottomBox title="Oracle" sub="Attests to outcome at expiry" />
          </div>
          <div className="py-2 text-[#F7931A]"><ArrowDown className="w-5 h-5" /></div>
          <WalletBox label="Taker" />
        </div>

        <p className="text-center italic text-[#F7931A] mt-12 text-sm">
          Never holds keys. Never signs for users. Never blocks settlement.
        </p>
      </div>
    </section>
  );
}
