import { UserCheck, Key, Lock, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function DLCCard({
  Icon,
  title,
  body,
}: {
  Icon: LucideIcon;
  title: string;
  body: string;
}) {
  return (
    <div className="bg-[#F4F6FB] border border-[#E2E6EE] rounded-md p-8">
      <div className="w-10 h-10 rounded-full bg-[#F7931A]/10 flex items-center justify-center mb-5">
        <Icon className="w-5 h-5 text-[#F7931A]" />
      </div>
      <h3
        className="font-bold text-[#0B1220] text-lg mb-3"
        style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
      >
        {title}
      </h3>
      <p className="text-[#3C4A66] leading-relaxed">{body}</p>
    </div>
  );
}

export default function DLC() {
  return (
    <section id="dlc" className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Primer
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          What is a Discreet Log Contract?
        </h2>
        <p className="text-[#3C4A66] text-lg max-w-2xl mb-14">
          A self-enforcing Bitcoin contract whose outcome is decided by an oracle’s signature,
          without ever revealing the contract on-chain.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <DLCCard
            Icon={UserCheck}
            title="Self-custodial"
            body="Funds stay in a 2-of-2 multisig owned by the two parties. No third party ever holds keys."
          />
          <DLCCard
            Icon={Key}
            title="Oracle-settled"
            body="An oracle attests to the outcome with a Schnorr signature. That signature unlocks the winning payout (and only that one)."
          />
          <DLCCard
            Icon={Lock}
            title="Privacy-preserving"
            body="On-chain footprint looks like an ordinary multisig. Contract terms, oracle, and outcome stay off-chain."
          />
          <DLCCard
            Icon={Shield}
            title="Recoverable"
            body="A pre-signed refund transaction with a locktime is built upfront. If the oracle or coordinator goes silent, either party can broadcast it and recover their collateral."
          />
        </div>
      </div>
    </section>
  );
}
