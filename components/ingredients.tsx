import { Check } from "lucide-react"

export function Ingredients() {
  const ingredients = [
    {
      name: "Avela™ Pre-Ketones",
      amount: "11.5g",
      description: "Bioactive ketones found in coconuts and avocados",
    },
    {
      name: "Natural Green Tea Caffeine",
      amount: "80mg",
      description: "Smooth, sustained energy without jitters",
    },
    {
      name: "L-Theanine",
      amount: "Optimal dose",
      description: "Works synergistically with caffeine for focus",
    },
    {
      name: "Natural Stevia Sweetener",
      amount: "As needed",
      description: "Zero sugar, naturally sweet",
    },
  ]

  const benefits = [
    "Fasting & GLP-1 friendly",
    "Keto diet compatible",
    "Vegan formula",
    "No artificial colors",
    "Lightly carbonated",
    "All natural flavors",
  ]

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Ingredients */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-balance">What's Inside</h2>

            <div className="space-y-6">
              {ingredients.map((ingredient) => (
                <div
                  key={ingredient.name}
                  className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold">{ingredient.name}</h3>
                    <span className="text-primary font-bold">{ingredient.amount}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{ingredient.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Caffeine Content: 80mg per 12 fl oz can. Natural ingredients only.
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 rounded-2xl p-8">
              <h3 className="text-3xl font-bold mb-6">Designed for Your Lifestyle</h3>

              <div className="space-y-4 mb-8">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="bg-primary w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-primary/20 pt-6">
                <h4 className="font-semibold mb-3">Available Flavors</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
                    Ginger Lime
                  </span>
                  <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
                    Grapefruit Peach
                  </span>
                  <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
                    Pineapple Passionfruit
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
