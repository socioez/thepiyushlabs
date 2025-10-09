"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, ArrowRight, ShoppingBag, Share2, TrendingUp } from "lucide-react";

export default function ShowcasePage() {
  const showcaseItems = [
    {
      category: "E-commerce",
      title: "Luxury Watch",
      description: "Premium timepiece with elegant motion",
      beforeImage: "Product photo of luxury watch",
      afterVideo: "Cinematic video with smooth rotation"
    },
    {
      category: "E-commerce",
      title: "Sneaker Launch",
      description: "Dynamic product reveal with energy",
      beforeImage: "Sneaker product shot",
      afterVideo: "High-energy video with zoom effects"
    },
    {
      category: "Social Media",
      title: "Coffee Brand",
      description: "Warm, inviting morning vibe",
      beforeImage: "Coffee cup on table",
      afterVideo: "Cozy morning scene with steam animation"
    },
    {
      category: "Social Media",
      title: "Fashion Accessories",
      description: "Trendy lifestyle content",
      beforeImage: "Sunglasses flat lay",
      afterVideo: "Stylish reveal with light effects"
    },
    {
      category: "Advertising",
      title: "Tech Product",
      description: "Futuristic product showcase",
      beforeImage: "Smartphone product photo",
      afterVideo: "Sleek tech reveal with holographic effects"
    },
    {
      category: "Advertising",
      title: "Beauty Product",
      description: "Elegant cosmetics presentation",
      beforeImage: "Lipstick product shot",
      afterVideo: "Luxurious reveal with particle effects"
    }
  ];

  const categories = ["All", "E-commerce", "Social Media", "Advertising"];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge className="bg-primary/20 text-primary border-primary/30">
              Real Results
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold">
              See the Magic in Action
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore videos created by our community. From product photos to cinematic masterpieces.
            </p>
          </div>
        </div>
      </section>

      {/* Showcase Grid */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="All" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-12">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category} value={category} className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {showcaseItems
                    .filter(item => category === "All" || item.category === category)
                    .map((item, index) => (
                      <Card key={index} className="group bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden">
                        <CardContent className="p-0">
                          {/* Before/After Placeholder */}
                          <div className="relative aspect-square bg-gradient-to-br from-primary/20 to-secondary/20">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center space-y-4">
                                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                  <Play className="w-8 h-8 text-white" />
                                </div>
                                <div className="space-y-1">
                                  <p className="text-sm text-muted-foreground">Before</p>
                                  <p className="text-xs text-muted-foreground/70">{item.beforeImage}</p>
                                  <div className="flex items-center justify-center gap-2 pt-2">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse delay-100" />
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-200" />
                                  </div>
                                  <p className="text-sm text-muted-foreground pt-2">After</p>
                                  <p className="text-xs text-muted-foreground/70">{item.afterVideo}</p>
                                </div>
                              </div>
                            </div>
                            <Badge className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm">
                              {item.category}
                            </Badge>
                          </div>
                          
                          {/* Info */}
                          <div className="p-6 space-y-2">
                            <h3 className="text-xl font-bold">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Perfect for Every Use Case
            </h2>
            <p className="text-xl text-muted-foreground">
              From e-commerce to social media, create videos that convert
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/50 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">E-commerce</h3>
                <p className="text-muted-foreground">
                  Boost product page conversions with engaging video content. Show your products in motion and increase sales by up to 80%.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Product reveals
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    360° rotations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Feature highlights
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/50 rounded-lg flex items-center justify-center">
                  <Share2 className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-2xl font-bold">Social Media</h3>
                <p className="text-muted-foreground">
                  Create scroll-stopping content for Instagram, TikTok, and Facebook. Stand out in crowded feeds with cinematic videos.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    Reels & Stories
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    TikTok content
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    Brand storytelling
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Advertising</h3>
                <p className="text-muted-foreground">
                  Create high-performing ad creatives that drive clicks and conversions. Professional quality at a fraction of the cost.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Facebook Ads
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Google Display
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    Video campaigns
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  10K+
                </div>
                <p className="text-lg text-muted-foreground">Videos Created</p>
              </div>
              <div className="space-y-2">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                  95%
                </div>
                <p className="text-lg text-muted-foreground">Satisfaction Rate</p>
              </div>
              <div className="space-y-2">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  2.5x
                </div>
                <p className="text-lg text-muted-foreground">Avg. Conversion Boost</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Create Your Own Showcase
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of creators and brands transforming their product photos
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg px-8 py-6"
              asChild
            >
              <a href="https://t.me/ThePiyushLabsBot" target="_blank" rel="noopener noreferrer">
                Start Creating Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
