import { Zap, Droplet, Leaf, Brain } from "lucide-react"

export function ProductInfo() {
  const stats = [
    { icon: Zap, label: "Avela™ Ketones", value: "11.5g" },
    { icon: Droplet, label: "Sugar", value: "0g" },
    { icon: Leaf, label: "Natural Caffeine", value: "80mg" },
    { icon: Brain, label: "L-Theanine", value: "Yes" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-block mb-4 bg-primary/10 border border-primary/20 rounded-full px-4 py-2">
          <span className="text-sm font-semibold text-primary">GINGER LIME FLAVOR</span>
        </div>
        <h2 className="text-5xl font-bold mb-4 text-balance">KEY Ketone Energy Drink</h2>
        <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
          Powered by 11.5g Avela™ Pre-Ketones. Long-lasting energy from ketones, not sugar. Experience mental clarity
          without the crash.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <Icon className="w-8 h-8 text-primary mb-3" />
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          )
        })}
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          Why Avela™ Pre-Ketones?
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          Avela™ Pre-Ketones (R-1,3-Butanediol) provide sustained energy by converting to ketones in your body. Combined
          with natural caffeine and L-Theanine for focused energy without jitters or crashes.
        </p>
      </div>

      <button className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors">
        Shop Now
      </button>
    </div>
  )
}
