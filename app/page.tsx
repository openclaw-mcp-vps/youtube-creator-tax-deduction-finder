export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For YouTube Creators
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Find Every Tax Deduction<br />
          <span className="text-[#58a6ff]">From Your YouTube Expenses</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your bank statements and receipts. Our AI scans them instantly, categorizes your creator expenses, and generates a ready-to-use tax deduction report.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
        >
          Start Finding Deductions — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card surprises.</p>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📄</div>
            <h3 className="font-semibold text-white mb-1">Upload Statements</h3>
            <p className="text-sm text-[#8b949e]">Drop in bank statements or receipts in PDF or CSV format.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🤖</div>
            <h3 className="font-semibold text-white mb-1">AI Categorizes</h3>
            <p className="text-sm text-[#8b949e]">OpenAI identifies deductible creator expenses automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-white mb-1">Export Report</h3>
            <p className="text-sm text-[#8b949e]">Download a clean tax report to hand to your accountant.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Creator Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited document uploads</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> AI-powered expense categorization</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Deduction identification for creators</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Exportable tax reports (PDF/CSV)</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Cancel anytime</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What expenses can YouTube creators deduct?</h3>
            <p className="text-sm text-[#8b949e]">Camera gear, microphones, lighting, editing software, music licenses, internet bills, home office costs, and more — our AI knows them all.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my financial data secure?</h3>
            <p className="text-sm text-[#8b949e]">Your documents are processed securely and never stored permanently. We use encrypted connections and delete files after analysis.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do I need to earn a certain amount to benefit?</h3>
            <p className="text-sm text-[#8b949e]">This tool is built for creators earning $10k+ annually, but anyone with deductible creator expenses can benefit from organized deduction tracking.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} YouTube Creator Tax Deduction Finder. Not a substitute for professional tax advice.
      </footer>
    </main>
  );
}
