import { X } from 'lucide-react';

function BulletX({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[#3C4A66]">
      <X className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
      <span>{children}</span>
    </li>
  );
}

export default function Problem() {
  return (
    <section id="problem" className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          The Problem
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Bitcoin options today force a tricky trade-off.
        </h2>
        <p className="text-[#3C4A66] text-lg max-w-2xl mb-14">
          Users pick between custodial convenience and self-custodial friction. Most pick custody,
          and lose privacy, control, and (sometimes) their account.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="border border-[#E2E6EE] rounded-md overflow-hidden">
            <div className="flex">
              <div className="w-1 bg-[#DC2626] flex-shrink-0" />
              <div className="p-8">
                <h3
                  className="font-bold text-[#0B1220] text-xl mb-1"
                  style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
                >
                  Centralized exchanges
                </h3>
                <p className="italic text-[#6B7894] text-sm mb-6">Liquid, but at a price.</p>
                <ul className="space-y-3">
                  <BulletX>Custodial: your keys are theirs</BulletX>
                  <BulletX>KYC, geofencing, account closures</BulletX>
                  <BulletX>Privacy surrendered by design</BulletX>
                  <BulletX>Single point of failure</BulletX>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border border-[#E2E6EE] rounded-md overflow-hidden">
            <div className="flex">
              <div className="w-1 bg-[#DC2626] flex-shrink-0" />
              <div className="p-8">
                <h3
                  className="font-bold text-[#0B1220] text-xl mb-1"
                  style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
                >
                  Peer-to-peer DLCs
                </h3>
                <p className="italic text-[#6B7894] text-sm mb-6">
                  Self-custodial, but unusable at scale.
                </p>
                <ul className="space-y-3">
                  <BulletX>Counterparties have to find each other</BulletX>
                  <BulletX>Liquidity is fragmented across silos</BulletX>
                  <BulletX>Acceptor&apos;s &quot;free option&quot; exploits the offerer</BulletX>
                  <BulletX>Each side must build complex payout curves</BulletX>
                </ul>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="border border-[#E2E6EE] rounded-md overflow-hidden">
            <div className="flex">
              <div className="w-1 bg-[#DC2626] flex-shrink-0" />
              <div className="p-8">
                <h3
                  className="font-bold text-[#0B1220] text-xl mb-1"
                  style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
                >
                  DLC-specific wallet apps
                </h3>
                <p className="italic text-[#6B7894] text-sm mb-6">Self-custodial, but siloed.</p>
                <ul className="space-y-3">
                  <BulletX>Requires installing a dedicated wallet app</BulletX>
                  <BulletX>Liquidity limited to each app&apos;s own users</BulletX>
                  <BulletX>Adoption requires users to switch wallets</BulletX>
                  <BulletX>Every new entrant starts from zero</BulletX>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
