export default function Footer() {
  return (
    <footer className="bg-[#0B1220] border-t border-[#2A3554] py-8">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Wordmark */}
        <div className="flex items-center gap-1.5">
          <span
            className="font-bold text-[#E8ECF5]"
            style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
          >
            ColdPay
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#F7931A] inline-block" />
        </div>

        {/* Copyright */}
        <p className="text-[#6B7894] text-sm">
          &copy; 2026 ColdPay. Built for self-custodial Bitcoin.
        </p>

        {/* Links */}
        <div className="flex items-center gap-5">
          {['Docs', 'API reference', 'GitHub'].map((label) => (
            <a
              key={label}
              href="#"
              className="text-sm text-[#6B7894] hover:text-[#E8ECF5] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
