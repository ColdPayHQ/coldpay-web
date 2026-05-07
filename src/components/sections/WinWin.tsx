import { Wallet, Users, Server, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function WinCard({
  Icon,
  title,
  bullets,
}: {
  Icon: LucideIcon;
  title: string;
  bullets: string[];
}) {
  return (
    <div className="bg-[#F4F6FB] border border-[#E2E6EE] rounded-md overflow-hidden">
      <div className="h-1 bg-[#F7931A]" />
      <div className="p-8">
        <div className="w-10 h-10 rounded-full bg-[#F7931A]/10 flex items-center justify-center mb-5">
          <Icon className="w-5 h-5 text-[#F7931A]" />
        </div>
        <h3
          className="font-bold text-[#0B1220] text-xl mb-5"
          style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
        >
          {title}
        </h3>
        <ul className="space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[#3C4A66]">
              <ArrowRight className="w-4 h-4 text-[#F7931A] flex-shrink-0 mt-0.5" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function WinWin() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Business Model
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-14"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          A win for everyone in the chain.
        </h2>

        <div className="grid sm:grid-cols-3 gap-6">
          <WinCard
            Icon={Wallet}
            title="The wallet"
            bullets={[
              'New revenue stream via per-trade fees',
              'Differentiated feature, fast',
              'No new custody risk to manage',
            ]}
          />
          <WinCard
            Icon={Users}
            title="The user"
            bullets={[
              'Bitcoin options without leaving custody',
              'One unified, liquid order book',
              'Familiar wallet UX',
            ]}
          />
          <WinCard
            Icon={Server}
            title="The platform"
            bullets={[
              'Fee from integrated wallets',
              'Network effect across all integrators',
              'Sustained development funding',
            ]}
          />
        </div>
      </div>
    </section>
  );
}
