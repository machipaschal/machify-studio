
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter",
    price: "$2,999",
    description: "Perfect for small businesses and startups",
    features: [
      "Custom website design",
      "Mobile responsive",
      "Basic SEO optimization",
      "Contact form integration",
      "3 months support",
      "2 rounds of revisions"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$5,999",
    description: "Ideal for growing businesses",
    features: [
      "Everything in Starter",
      "Advanced animations",
      "CMS integration",
      "E-commerce functionality",
      "Performance optimization",
      "6 months support",
      "Unlimited revisions"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale projects",
    features: [
      "Everything in Professional",
      "Custom web application",
      "API integrations",
      "Advanced security",
      "Scalable architecture",
      "12 months support",
      "Dedicated project manager"
    ],
    popular: false
  }
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 px-6 sm:px-8 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your project. All plans include our commitment to quality and excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`bg-white/5 border-white/10 relative ${
                plan.popular ? 'border-[#8AD30B] scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#8AD30B] text-[#082233] px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-white text-2xl">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-[#8AD30B] my-4">{plan.price}</div>
                <CardDescription className="text-gray-400">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-[#8AD30B] flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-[#8AD30B] hover:bg-[#8AD30B]/90 text-[#082233]' 
                      : 'bg-white/10 hover:bg-[#8AD30B] hover:text-[#082233] text-white'
                  }`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
