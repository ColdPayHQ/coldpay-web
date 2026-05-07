import { CheckCircle2, Settings, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function StatusCard({
  Icon,
  title,
  items,
}: {
  Icon: LucideIcon;
  title: string;
  items: string[];
}) {
  return (
    <div className="border border-[#E2E6EE] rounded-md p-8">
      <div className="w-10 h-10 rounded-full bg-[#F7931A]/10 flex items-center justify-center mb-5">
        <Icon className="w-5 h-5 text-[#F7931A]" />
      </div>
      <h3
        className="font-bold text-[#0B1220] text-xl mb-5"
        style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
      >
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="text-[#3C4A66] text-sm flex items-start gap-2">
            <span className="text-[#F7931A] mt-1">–</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Status() {
  return (
    <section className="bg-[#F4F6FB] py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          Status
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-4"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Where we are today.
        </h2>
        <p className="text-[#3C4A66] text-lg max-w-2xl mb-14">
          A working coordinator implementation, validated end-to-end on Bitcoin regtest.
        </p>

        <div className="grid sm:grid-cols-3 gap-6">
          <StatusCard
            Icon={CheckCircle2}
            title="Built"
            items={[
              'Full Offer / Accept / Sign protocol',
              'Order book + matching engine',
              'PUT/CALL payout curve generator',
              'ECDSA adaptor signatures',
              'Settlement pipeline through CET broadcast',
              'Documented FastAPI (Swagger / ReDoc)',
            ]}
          />
          <StatusCard
            Icon={Settings}
            title="In progress"
            items={[
              'Background settlement orchestration',
              'Production oracle integrations',
              'Reference wallet client (SDK)',
              'Hardening, observability, audits',
            ]}
          />
          <StatusCard
            Icon={Rocket}
            title="Next"
            items={[
              'First wallet pilot integrations',
              'Mainnet launch with selected partners',
              'Expanded instrument set',
            ]}
          />
        </div>
      </div>
    </section>
  );
}
