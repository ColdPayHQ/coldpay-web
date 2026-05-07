const steps = [
  {
    n: 1,
    title: 'Order',
    body: 'Maker posts an offer (instrument, side, price, qty) via the wallet. Funds reserved locally.',
  },
  {
    n: 2,
    title: 'Match',
    body: 'Coordinator matches with a taker from any integrated wallet on the same order book.',
  },
  {
    n: 3,
    title: 'Sign',
    body: 'Coordinator builds the contract. Each side reviews and signs locally, keys never leave.',
  },
  {
    n: 4,
    title: 'Broadcast',
    body: 'Coordinator validates both signature sets, then broadcasts the funding transaction atomically.',
  },
  {
    n: 5,
    title: 'Settle',
    body: 'Oracle attests at expiry. Winning party broadcasts the CET. Coordinator can do this for them.',
  },
];

export default function Steps() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          How It Works
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-14"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Five steps. Keys never leave the wallet.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => (
            <div key={step.n} className="border border-[#E2E6EE] rounded-md overflow-hidden">
              <div className="h-1 bg-[#F7931A]" />
              <div className="p-6">
                <p
                  className="text-[#F7931A] font-bold mb-3"
                  style={{
                    fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
                    fontSize: '2.5rem',
                    lineHeight: 1,
                  }}
                >
                  {step.n}
                </p>
                <h3
                  className="font-bold text-[#0B1220] mb-2"
                  style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-[#3C4A66] leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 italic text-[#6B7894] text-sm">
          At every step the coordinator works with public keys, unsigned transactions, and adaptor
          signatures only.
        </p>
      </div>
    </section>
  );
}
