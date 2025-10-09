"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  Zap, 
  Video, 
  ArrowRight, 
  Check,
  Star,
  Play
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/30">
              <Sparkles className="w-3 h-3 mr-1" />
              Powered by GPT-4o + NanoBanana + Veo-3
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Transform Product Photos into{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Cinematic Videos
              </span>{" "}
              in Seconds
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              AI-powered Telegram bot that creates stunning, professional video content from your product images. No editing skills required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg px-8 py-6"
                asChild
              >
                <a href="https://t.me/ThePiyushLabsBot" target="_blank" rel="noopener noreferrer">
                  Try on Telegram
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-border hover:bg-card"
                asChild
              >
                <Link href="/how-it-works">
                  See How It Works
                  <Play className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-secondary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-secondary" />
                <span>5 free videos</span>
              </div>
            </div>
          </div>
          
          {/* Demo Video Placeholder */}
          <div className="max-w-5xl mx-auto mt-16">
            <div className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                    <Play className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-lg text-muted-foreground">Demo Video Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Powered by Cutting-Edge AI
            </h2>
            <p className="text-xl text-muted-foreground">
              We combine the best AI technologies to create cinematic videos that captivate your audience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/50 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">GPT-4o Captions</h3>
                <p className="text-muted-foreground">
                  Advanced AI generates compelling, cinematic descriptions that tell your product's story
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border hover:border-secondary/50 transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/50 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-2xl font-bold">NanoBanana Enhancement</h3>
                <p className="text-muted-foreground">
                  Intelligent image processing optimizes your photos for maximum visual impact
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold">Veo-3 Video Generation</h3>
                <p className="text-muted-foreground">
                  State-of-the-art video synthesis creates smooth, professional cinematic content
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Loved by Creators & Brands
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our users are saying about ThePiyushLabs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "E-commerce Manager",
                content: "This bot transformed our product marketing. We're creating professional videos in minutes instead of hours. Our conversion rate increased by 40%!",
                rating: 5
              },
              {
                name: "Marcus Rodriguez",
                role: "Social Media Creator",
                content: "The quality is incredible. My followers can't believe these videos are AI-generated. It's like having a professional video editor in my pocket.",
                rating: 5
              },
              {
                name: "Priya Sharma",
                role: "Startup Founder",
                content: "As a bootstrapped startup, we couldn't afford expensive video production. ThePiyushLabs gave us studio-quality content at a fraction of the cost.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <Card key={i} className="bg-card border-border">
                <CardContent className="p-8 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Ready to Create Stunning Videos?
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Start transforming your product photos into cinematic videos today. No credit card required.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg px-8 py-6"
              asChild
            >
              <a href="https://t.me/ThePiyushLabsBot" target="_blank" rel="noopener noreferrer">
                Get Started on Telegram
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
