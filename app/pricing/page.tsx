"use client";

import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Zap, Crown, ArrowRight } from "lucide-react";

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for trying out the platform",
      icon: Sparkles,
      features: [
        "5 videos per month",
        "GPT-4o caption generation",
        "Standard video quality (720p)",
        "Basic support",
        "Telegram bot access",
        "Watermark on videos"
      ],
      cta: "Get Started Free",
      popular: false,
      gradient: "from-muted to-muted/50"
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "For creators and small businesses",
      icon: Zap,
      features: [
        "50 videos per month",
        "GPT-4o caption generation",
        "HD video quality (1080p)",
        "Priority support",
        "No watermark",
        "Custom caption editing",
        "Advanced AI enhancements",
        "Commercial usage rights"
      ],
      cta: "Start Pro Trial",
      popular: true,
      gradient: "from-primary to-secondary"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For agencies and large teams",
      icon: Crown,
      features: [
        "Unlimited videos",
        "GPT-4o caption generation",
        "4K video quality",
        "Dedicated support",
        "No watermark",
        "API access",
        "Custom branding",
        "Team collaboration",
        "Priority processing",
        "Custom AI training"
      ],
      cta: "Contact Sales",
      popular: false,
      gradient: "from-secondary to-primary"
    }
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge className="bg-primary/20 text-primary border-primary/30">
              Simple, Transparent Pricing
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold">
              Choose Your Plan
            </h1>
            <p className="text-xl text-muted-foreground">
              Start free, upgrade when you need more. No hidden fees, cancel anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index}
                className={`relative ${
                  plan.popular 
                    ? 'border-primary shadow-2xl shadow-primary/20 scale-105' 
                    : 'border-border'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0 px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center space-y-4 pt-8">
                  <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                  <div className="pt-4">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-5xl font-bold">{plan.price}</span>
                      {plan.price !== "Custom" && (
                        <span className="text-muted-foreground">/{plan.period.split(' ')[0]}</span>
                      )}
                    </div>
                    {plan.period !== "contact us" && (
                      <p className="text-sm text-muted-foreground mt-1">{plan.period}</p>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6 px-6 pb-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-primary' : 'text-secondary'
                        }`} />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="px-6 pb-8">
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary to-secondary hover:opacity-90'
                        : 'bg-card hover:bg-muted border border-border'
                    }`}
                    size="lg"
                    asChild
                  >
                    <a href="https://t.me/ThePiyushLabsBot" target="_blank" rel="noopener noreferrer">
                      {plan.cta}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-4xl md:text-5xl font-bold">
                Compare Plans
              </h2>
              <p className="text-xl text-muted-foreground">
                See what's included in each plan
              </p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold">Feature</th>
                    <th className="text-center py-4 px-4 font-semibold">Free</th>
                    <th className="text-center py-4 px-4 font-semibold">Pro</th>
                    <th className="text-center py-4 px-4 font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { feature: "Videos per month", free: "5", pro: "50", enterprise: "Unlimited" },
                    { feature: "Video quality", free: "720p", pro: "1080p", enterprise: "4K" },
                    { feature: "GPT-4o captions", free: true, pro: true, enterprise: true },
                    { feature: "Watermark", free: "Yes", pro: "No", enterprise: "No" },
                    { feature: "Caption editing", free: false, pro: true, enterprise: true },
                    { feature: "Commercial rights", free: false, pro: true, enterprise: true },
                    { feature: "API access", free: false, pro: false, enterprise: true },
                    { feature: "Custom branding", free: false, pro: false, enterprise: true },
                    { feature: "Priority support", free: false, pro: true, enterprise: true },
                    { feature: "Team collaboration", free: false, pro: false, enterprise: true },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="py-4 px-4 text-muted-foreground">{row.feature}</td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.free === 'boolean' ? (
                          row.free ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          <span className="text-sm">{row.free}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.pro === 'boolean' ? (
                          row.pro ? <Check className="w-5 h-5 text-primary mx-auto" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          <span className="text-sm">{row.pro}</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center">
                        {typeof row.enterprise === 'boolean' ? (
                          row.enterprise ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <span className="text-muted-foreground">—</span>
                        ) : (
                          <span className="text-sm">{row.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-4xl md:text-5xl font-bold">
                Pricing FAQs
              </h2>
            </div>
            
            <div className="space-y-6">
              {[
                {
                  q: "Can I upgrade or downgrade anytime?",
                  a: "Yes! You can change your plan at any time. Upgrades take effect immediately, and downgrades apply at the start of your next billing cycle."
                },
                {
                  q: "What happens if I exceed my video limit?",
                  a: "You'll be notified when you're close to your limit. You can either upgrade your plan or wait until the next billing cycle. We never charge overage fees."
                },
                {
                  q: "Do you offer refunds?",
                  a: "We offer a 14-day money-back guarantee on all paid plans. If you're not satisfied, contact us for a full refund."
                },
                {
                  q: "Is there a free trial for Pro?",
                  a: "Yes! You get a 7-day free trial of Pro when you sign up. No credit card required."
                }
              ].map((faq, i) => (
                <Card key={i} className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Start Creating Today
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of creators transforming their product photos into cinematic videos
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg px-8 py-6"
              asChild
            >
              <a href="https://t.me/ThePiyushLabsBot" target="_blank" rel="noopener noreferrer">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
