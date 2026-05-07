import { Users, Coins, Scale, LineChart, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function FixCard({
  Icon,
  problem,
  solution,
}: {
  Icon: LucideIcon;
  problem: string;
  solution: string;
}) {
  return (
    <div className="border border-[#E2E6EE] rounded-md overflow-hidden flex">
      <div className="w-1 bg-[#F7931A] flex-shrink-0" />
      <div className="p-8">
        <div className="w-10 h-10 rounded-full bg-[#F7931A]/10 flex items-center justify-center mb-5">
          <Icon className="w-5 h-5 text-[#F7931A]" />
        </div>
        <p className="font-bold text-[#0B1220] mb-2">{problem}</p>
        <p className="text-[#3C4A66]">{solution}</p>
      </div>
    </div>
  );
}

export default function Fix() {
  return (
    <section id="fix" className="bg-[#F4F6FB] py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          How We Fix It
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-14"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Five pain points. Five answers.
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          <FixCard
            Icon={Users}
            problem="Counterparties can't find each other"
            solution="A shared API any wallet can plug into. Every wallet's users reach every other wallet's users."
          />
          <FixCard
            Icon={Coins}
            problem="Liquidity is fragmented across silos"
            solution="One unified order book. Concentrated depth across all integrated wallets."
          />
          <FixCard
            Icon={Scale}
            problem="The taker can exploit the 'free option'"
            solution="Coordinator broadcasts atomically. Both parties commit, or neither does, no exploitable window."
          />
          <FixCard
            Icon={LineChart}
            problem="Payout curves are too complex"
            solution="We build the four standard option payouts (PUT/CALL × buy/sell). Wallets just verify and sign."
          />
          <FixCard
            Icon={Wallet}
            problem="Existing DLC products need a dedicated app"
            solution="ColdPay integrates into wallets users already have. Each new wallet grows the shared liquidity pool for everyone."
          />
        </div>
      </div>
    </section>
  );
}
