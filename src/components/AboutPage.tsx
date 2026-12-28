// src/components/AboutPage.tsx
// Premium About JDU Tech Hall view

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
          About JDU Tech Hall
        </h2>
        <p className="mt-3 text-slate-400 leading-relaxed">
          A modern, Pi-native tech storefront bringing honest GCV pricing, transparent currency conversion, and buyer protection to everyday electronics across Africa and beyond.
        </p>
      </header>

      <section className="bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-semibold text-white">Our Mission</h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          We believe technology should be accessible, fairly priced, and payable in the currencies people actually hold — including Pi. JDU Tech Hall exists to bridge retail reality with Web3 payments without hiding fees or inflating prices behind opaque conversions.
        </p>
      </section>

      <section className="bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-semibold text-white">GCV Pricing Transparency</h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Every product displays its price in three layers: primary Pi GCV value (using the global consensus of <span className="text-orange-400 font-mono">π = $314,159 USD</span>), local fiat equivalent based on live FX rates, and a stable USD reference. No hidden markups — what you see is what settles.
        </p>
      </section>

      <section className="bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-semibold text-white">PiNet Integration</h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Payments are processed directly through the Pi Network SDK inside the Pi Browser. Your session token lives only in memory during checkout; nothing sensitive touches disk or third-party trackers. Authentication flows through our App Studio backend for verifiable user identity.
        </p>
      </section>

      <section className="bg-slate-800/40 backdrop-blur-md border border-slate-600/40 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-semibold text-white">Buyer Protection</h3>
        <ul className="text-sm text-slate-300 space-y-2 list-disc pl-5">
          <li>Escrow-backed orders until delivery confirmation.</li>
          <li>Dispute resolution handled by JDU Tech Hall operations team.</li>
          <li>Full refund policy for counterfeit or undelivered items.</li>
        </ul>
      </section>

      <section className="bg-slate-800/20 border border-dashed border-slate-600/60 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-300">About the Founder / Owner (Coming Soon)</h3>
        <p className="mt-2 text-sm text-slate-500 italic">
          This section will introduce the founder's story, vision, and contact channels once finalized. Stay tuned.
        </p>
      </section>
    </div>
  );
}