export default function Hero() {
  return (
    <section className="relative bg-[#0B1220] min-h-screen flex items-center overflow-hidden">
      {/* Decorative orange circle */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(247,147,26,0.13) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 pt-24 pb-20 w-full">
        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-6">
          Power your Bitcoin wallet with DLCs
        </p>

        {/* Headline block with left orange bar */}
        <div className="flex gap-5 items-stretch max-w-3xl">
          <div className="w-1 rounded-full bg-[#F7931A] flex-shrink-0" />
          <div>
            <h1
              className="font-bold text-[#E8ECF5] leading-[1.05] mb-6"
              style={{
                fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              }}
            >
              Self-custodial Bitcoin options, in your wallet.
            </h1>
            <p className="text-lg text-[#B7C0D4] leading-relaxed max-w-2xl mb-10">
              ColdPay is an API service that lets any Bitcoin wallet offer a liquid market for PUT
              and CALL options, respecting privacy and without taking custody of user funds.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#how"
                className="bg-[#F7931A] text-[#0B1220] font-semibold px-6 py-3 rounded-md hover:bg-[#e8841a] transition-colors"
              >
                How it works
              </a>
              <a
                href="#integrate"
                className="border border-[#2A3554] text-[#E8ECF5] font-semibold px-6 py-3 rounded-md hover:border-[#F7931A] transition-colors"
              >
                Integrate
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm italic text-[#F7931A]">
          Looking for wallet partners. Feel free to <a href="https://x.com/raul_6102" className="underline underline-offset-2">contact us</a>!
        </p>
      </div>
    </section>
  );
}
