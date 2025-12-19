import { Sparkles, Zap, Heart, Brain, Shield, Leaf } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Zap,
      title: "Long Lasting Energy",
      description: "Experience sustained energy from bioactive ketones, not sugar crashes.",
    },
    {
      icon: Brain,
      title: "Mental Focus",
      description: "Optimal balance of caffeine and L-theanine for improved attention and clarity.",
    },
    {
      icon: Leaf,
      title: "100% Natural",
      description: "Everything is natural. No artificial ingredients, just nature's energy.",
    },
    {
      icon: Heart,
      title: "Sugar Free",
      description: "Zero sugar. Ketones provide clean fuel to keep you in fat burn mode.",
    },
    {
      icon: Shield,
      title: "Low Caffeine",
      description: "80mg of natural green tea caffeine instead of 200mg+ synthetic jolt.",
    },
    {
      icon: Sparkles,
      title: "No Crash or Jitters",
      description: "A light lift with a smooth ride. Power through your day naturally.",
    },
  ]

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">The New Evolution in Performance</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Unlock natural power with every can. Designed for brain and body performance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
