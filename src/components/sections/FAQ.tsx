'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs: { title: string; content: React.ReactNode }[] = [
  {
    title: 'What is ColdPay?',
    content: (
      <div className="space-y-4 text-[#3C4A66] leading-relaxed">
        <p>
          ColdPay is a coordinator API for Bitcoin option contracts (PUT and CALL) built on top
          of Discreet Log Contracts (DLCs). It is sold as an integration to self-custodial Bitcoin
          wallet teams. By connecting to ColdPay&apos;s REST API, a wallet can offer its users a fully
          functional, liquid market for Bitcoin options without ever taking custody of their funds.
        </p>
        <p>
          Think of it as infrastructure: the same way a payment processor handles the complexity of
          card rails so a merchant doesn&apos;t have to, ColdPay handles the complexity of DLC protocol
          machinery so your wallet team doesn&apos;t have to.
        </p>
      </div>
    ),
  },
  {
    title: 'The problem it solves',
    content: (
      <div className="space-y-4 text-[#3C4A66] leading-relaxed">
        <p>Today, Bitcoin users who want to trade options face a binary choice:</p>
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-[#0B1220] mb-1">Centralized exchanges</p>
            <p>
              Offer liquidity, but at the cost of KYC, account closures, geofencing, and (most
              critically) giving up custody. Users hand over their keys. That is a fundamental
              trust assumption that self-custodial wallets are built to eliminate.
            </p>
          </div>
          <div>
            <p className="font-semibold text-[#0B1220] mb-1">Peer-to-peer DLCs</p>
            <p>
              Preserve custody, but are impractical at scale. Two parties have to find each other.
              Liquidity is thin and siloed. The offerer is exposed to the &quot;free option&quot; problem
              (the taker can observe price movement and decide whether to accept, with no cost). And
              both sides have to implement complex payout curve logic themselves.
            </p>
          </div>
          <div>
            <p className="font-semibold text-[#0B1220] mb-1">DLC-specific wallet apps</p>
            <p>
              A handful of DLC-based options products do exist. But they require users to install a
              dedicated wallet app and register a new account. This turns each product into a walled
              garden: liquidity is limited to that app&apos;s own user base, adoption requires a behaviour
              change from the user, and each new entrant starts from zero. ColdPay takes the opposite
              approach: bring the capability to wallets users already have, so that liquidity
              aggregates across the whole ecosystem instead of fragmenting inside each app.
            </p>
          </div>
        </div>
        <p>
          ColdPay eliminates both trade-offs. It brings exchange-grade liquidity to a
          self-custodial, DLC-based options market.
        </p>
      </div>
    ),
  },
  {
    title: 'How it works',
    content: (
      <div className="space-y-4 text-[#3C4A66] leading-relaxed">
        <p>
          At the heart of ColdPay is a <span className="font-semibold text-[#0B1220]">coordinator</span>:
          a server that sits between the two parties to a DLC option contract and handles all the
          protocol machinery, without ever holding keys or funds.
        </p>
        <p>
          For example, when a user wants to buy a CALL option, they post an offer
          via your wallet&apos;s UI. ColdPay matches that offer against a taker from any integrated
          wallet. The coordinator then:
        </p>
        <ol className="space-y-2 list-none">
          {[
            'Builds the DLC messages (Offer / Accept / Sign) according to spec',
            'Generates the full payout curve and the set of Contract Execution Transactions (CETs) for the chosen option type',
            'Collects adaptor signatures from both sides and validates them, including DLEQ proofs',
            'Broadcasts the funding transaction atomically: both parties commit, or neither does, eliminating the free option exploit',
            'Watches the oracle at expiry and broadcasts the winning CET',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="text-[#F7931A] font-bold flex-shrink-0"
                style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
              >
                {i + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p>
          At every step, private keys never leave the users&apos; wallets. The coordinator works
          exclusively with public keys, transactions, and signatures. Settlement is
          non-custodial by construction: even if ColdPay goes silent, either party can broadcast
          their pre-signed refund transaction and recover their collateral.
        </p>
      </div>
    ),
  },
  {
    title: 'What your wallet needs to implement',
    content: (
      <div className="space-y-4 text-[#3C4A66] leading-relaxed">
        <p>The integration surface is deliberately small. Your wallet team needs to:</p>
        <ul className="space-y-2">
          {[
            'Display the order book and order status UI',
            'Select funding UTXOs and provide the funding public key',
            'Sign CET adaptor signatures locally',
            'Sign refund and funding inputs locally',
            'Authenticate to the coordinator API via bearer token',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="text-[#F7931A] font-bold flex-shrink-0 mt-0.5">–</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          Everything else (matching, payout curve generation, CET construction, signature
          validation, broadcast, settlement) is handled by ColdPay.
        </p>
      </div>
    ),
  },
  {
    title: 'Why this is interesting for your wallet',
    content: (
      <div className="space-y-5 text-[#3C4A66] leading-relaxed">
        {[
          {
            heading: 'A new revenue stream',
            body: 'Options trading generates per-trade fee revenue. As an integrated wallet, you earn a share of every trade your users place. This is a meaningful, recurring revenue stream beyond the thin margins on simple sends, and it requires no new custody risk on your part.',
          },
          {
            heading: 'No custody risk added',
            body: 'Your users keep their keys. You never touch their funds. There is no new regulatory surface for you to manage, no insurance requirement, no cold storage infrastructure to operate.',
          },
          {
            heading: 'A differentiated feature, fast',
            body: 'Self-custodial Bitcoin options is a genuinely new capability for a wallet to offer. It is a strong product differentiator in a market where most wallets look alike. And because ColdPay handles the DLC complexity, your team can ship it without becoming DLC experts.',
          },
        ].map(({ heading, body }) => (
          <div key={heading}>
            <p className="font-semibold text-[#0B1220] mb-1">{heading}</p>
            <p>{body}</p>
          </div>
        ))}
        <div>
          <p className="font-semibold text-[#0B1220] mb-1">Immediate access to a shared liquidity pool</p>
          <p>
            This is the key network effect. When you integrate, your users don&apos;t just trade
            against each other: they trade against the{' '}
            <span className="font-bold text-[#0B1220]">users of every other wallet that has integrated ColdPay</span>.
            From day one, your users have access to a unified order book with concentrated depth.
            You don&apos;t need to build liquidity from scratch. You plug in and inherit it.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: 'The trust model',
    content: (
      <div className="space-y-4 text-[#3C4A66] leading-relaxed">
        <p>ColdPay is designed so that trusting it is optional, not required.</p>
        <div>
          <p className="font-semibold text-[#0B1220] mb-2">The coordinator does:</p>
          <ul className="space-y-1">
            {[
              'Build DLC-spec compliant messages',
              'Propose payout curves (which the wallet must verify)',
              'Validate both parties’ signatures and broadcast transactions',
              'Watch the oracle and broadcast winning CETs on behalf of users',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-emerald-500 font-bold flex-shrink-0">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-[#0B1220] mb-2">The coordinator does not:</p>
          <ul className="space-y-1">
            {[
              'Take custody of user funds',
              'Sign on behalf of users (no private keys, ever)',
              'Modify contract terms after both parties have signed',
              'Block settlement (users can broadcast their own CETs at any time)',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-red-500 font-bold flex-shrink-0">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <p>
          This is the correct trust model for infrastructure: ColdPay is useful because it
          automates the protocol, but it is never in a position to steal or freeze funds.
        </p>
      </div>
    ),
  },
  {
    title: 'Why now',
    content: (
      <div className="space-y-5 text-[#3C4A66] leading-relaxed">
        <p>Three forces are converging:</p>
        {[
          {
            heading: 'Custodial pressure is increasing',
            body: 'Regulatory action against centralized derivatives exchanges is accelerating: account closures, KYC requirements, and geofencing are becoming more aggressive every quarter. Users are looking for alternatives.',
          },
          {
            heading: 'Self-custodial wallets need sustainable revenue',
            body: "Transaction fee revenue is under pressure. Wallets that offer premium financial services (options, derivatives, yield) will have a structural advantage over those that don't.",
          },
          {
            heading: 'The DLC protocol is ready',
            body: 'The cryptographic primitives (adaptor signatures, DLEQ proofs, Schnorr oracles) are mature and well-understood. What has been missing is a production-grade coordinator that makes them accessible. That is what ColdPay provides.',
          },
        ].map(({ heading, body }) => (
          <div key={heading}>
            <p className="font-semibold text-[#0B1220] mb-1">{heading}</p>
            <p>{body}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Who should talk to us',
    content: (
      <div className="space-y-4 text-[#3C4A66] leading-relaxed">
        <p>ColdPay is looking for self-custodial Bitcoin wallet teams who want to:</p>
        <ul className="space-y-2">
          {[
            'Add options trading as a feature without building DLC infrastructure in-house',
            'Access a shared liquidity pool from day one',
            'Generate per-trade fee revenue from a new product line',
            'Offer users a genuinely differentiated, self-custodial experience',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="text-[#F7931A] font-bold flex-shrink-0 mt-0.5">–</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p>
          The coordinator is built and validated end-to-end on Bitcoin regtest and testnet3.
          Production integrations and the first mainnet pilots are the immediate next step,
          and we want to do those with you.
        </p>
      </div>
    ),
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F7931A] mb-4">
          FAQ
        </p>
        <h2
          className="font-bold text-[#0B1220] leading-[1.05] mb-14"
          style={{
            fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
          }}
        >
          Everything you need to know.
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`border rounded-md overflow-hidden transition-colors ${
                  isOpen ? 'border-[#F7931A]' : 'border-[#E2E6EE]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-7 py-5 text-left group"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-semibold transition-colors ${
                      isOpen ? 'text-[#F7931A]' : 'text-[#0B1220] group-hover:text-[#F7931A]'
                    }`}
                    style={{ fontFamily: "Georgia, 'Iowan Old Style', 'Source Serif 4', serif" }}
                  >
                    {faq.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 ml-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#F7931A]' : 'text-[#6B7894]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-7 pb-7 border-t border-[#E2E6EE]">
                    <div className="pt-5">{faq.content}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
