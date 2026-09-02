"use client";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 font-bold">
            M
          </div>

          <div>
            <h1 className="text-xl font-bold">MerchantMind</h1>
            <p className="text-xs text-zinc-400">
              AI Commerce Intelligence
            </p>
          </div>
        </div>

        <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
          ● Agent Online
        </div>
      </nav>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-8 py-16">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold tracking-widest text-violet-400">
            MERCHANT AI COMMAND CENTER
          </p>

          <h2 className="text-5xl font-bold tracking-tight">
            Your merchant has a new brain.
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            MerchantMind understands buyers, finds the right products,
            creates intelligent offers, and helps merchants grow —
            while staying within merchant-defined rules.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          
          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">AI Buyers Today</p>
            <h3 className="mt-3 text-4xl font-bold">24</h3>
            <p className="mt-2 text-sm text-emerald-400">
              ↑ 18% from yesterday
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">Revenue Opportunities</p>
            <h3 className="mt-3 text-4xl font-bold">₹48,500</h3>
            <p className="mt-2 text-sm text-violet-400">
              AI recommendations active
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
            <p className="text-sm text-zinc-400">Policy Compliance</p>
            <h3 className="mt-3 text-4xl font-bold">100%</h3>
            <p className="mt-2 text-sm text-emerald-400">
              All decisions controlled
            </p>
          </div>

        </div>

        {/* AI Agent Section */}
        <div className="mt-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-transparent p-8">
          <p className="text-sm font-semibold text-violet-400">
            LIVE AI AGENT
          </p>

          <h3 className="mt-3 text-2xl font-bold">
            What is your buyer looking for?
          </h3>

          <div className="mt-6 flex gap-3">
            <input
              className="flex-1 rounded-xl border border-white/10 bg-black px-5 py-4 text-white outline-none placeholder:text-zinc-600 focus:border-violet-500"
              placeholder="Example: I need headphones for movies under ₹8,000..."
            />

            <button className="rounded-xl bg-violet-600 px-6 py-4 font-semibold transition hover:bg-violet-500">
              Ask MerchantMind →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}