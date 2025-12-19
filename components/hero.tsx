export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="inline-block mb-6">
          <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary">Powered by Bioactive Ketones</span>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
          Unlock Your
          <br />
          <span className="text-primary">Full Potential</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
          Experience the new evolution in brain and body performance. Long-lasting energy from ketones, not sugar.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors">
            Explore the Science
          </button>
          <button className="border border-border px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary transition-colors">
            View Flavors
          </button>
        </div>

        <div className="mt-20">
          <p className="text-sm text-muted-foreground mb-4">Scroll to experience</p>
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full mx-auto flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
