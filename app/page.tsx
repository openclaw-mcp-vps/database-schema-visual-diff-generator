export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">

      {/* Hero */}
      <section className="text-center mb-24">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Database Tools
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Visual Diffs for<br />Database Schema Changes
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Upload before/after SQL schemas and instantly get visual diagrams with highlighted changes — perfect for code reviews and documentation.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $14/mo
        </a>

        {/* Mini diagram preview */}
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <div className="flex gap-6 justify-center flex-wrap">
            <div className="flex-1 min-w-[140px]">
              <p className="text-[#8b949e] text-xs mb-2 uppercase tracking-wide">Before</p>
              <div className="border border-[#30363d] rounded p-3 space-y-1">
                <p className="text-[#c9d1d9]">users</p>
                <p className="text-[#8b949e] text-xs pl-2">id INT</p>
                <p className="text-[#8b949e] text-xs pl-2">email TEXT</p>
              </div>
            </div>
            <div className="flex items-center text-[#58a6ff] text-xl">→</div>
            <div className="flex-1 min-w-[140px]">
              <p className="text-[#8b949e] text-xs mb-2 uppercase tracking-wide">After</p>
              <div className="border border-[#30363d] rounded p-3 space-y-1">
                <p className="text-[#c9d1d9]">users</p>
                <p className="text-[#8b949e] text-xs pl-2">id INT</p>
                <p className="text-[#8b949e] text-xs pl-2">email TEXT</p>
                <p className="text-green-400 text-xs pl-2">+ phone TEXT</p>
                <p className="text-green-400 text-xs pl-2">+ created_at TS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <p className="text-[#58a6ff] font-semibold mb-1">Pro</p>
          <p className="text-4xl font-bold text-white mb-1">$14<span className="text-lg font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for schema diffs</p>
          <ul className="space-y-3 mb-8 text-sm">
            {[
              'Unlimited schema comparisons',
              'D3.js visual diagrams',
              'SQL & migration file support',
              'Shareable diff reports',
              'Export to PNG / SVG'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'What SQL dialects are supported?',
              a: 'PostgreSQL, MySQL, and SQLite schemas are fully supported. Upload .sql files or paste raw DDL statements directly.'
            },
            {
              q: 'How are changes highlighted in the diagrams?',
              a: 'Added columns/tables appear in green, removed ones in red, and modified definitions in yellow — making reviews instant.'
            },
            {
              q: 'Can I share diffs with my team?',
              a: 'Yes. Every generated diff gets a unique shareable URL so teammates can view the visual comparison without an account.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-[#30363d] pb-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
