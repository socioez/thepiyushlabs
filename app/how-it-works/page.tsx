"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Upload, 
  Sparkles, 
  CheckCircle, 
  Video,
  ArrowRight,
  Clock,
  Edit3
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function HowItWorksPage() {
  const steps = [
    {
      number: "01",
      icon: Upload,
      title: "Upload Your Product Photo",
      description: "Simply send your product image to our Telegram bot. Any format works - JPG, PNG, or HEIC.",
      details: "The bot accepts high-quality product photos. For best results, use well-lit images with clear product visibility."
    },
    {
      number: "02",
      icon: Sparkles,
      title: "AI Generates Cinematic Caption",
      description: "GPT-4o analyzes your image and creates a compelling, cinematic description that tells your product's story.",
      details: "This process typically takes 5-15 seconds. Our AI considers composition, lighting, product features, and emotional appeal to craft the perfect narrative."
    },
    {
      number: "03",
      icon: CheckCircle,
      title: "Review & Edit (Optional)",
      description: "Approve the AI-generated caption or edit it to match your brand voice perfectly.",
      details: "You have full control. Make tweaks, add brand-specific language, or approve as-is. The choice is yours."
    },
    {
      number: "04",
      icon: Video,
      title: "Receive Your Cinematic Video",
      description: "Veo-3 transforms your image into a stunning video with smooth animations and professional effects.",
      details: "Video generation takes 30-60 seconds. You'll receive a high-quality MP4 ready for social media, ads, or your website."
    }
  ];

  const faqs = [
    {
      question: "How long does the caption generation take?",
      answer: "The AI caption generation typically takes 5-15 seconds. GPT-4o analyzes your product image to understand its features, context, and visual appeal, then crafts a compelling cinematic description that enhances the final video."
    },
    {
      question: "Can I edit the AI-generated caption?",
      answer: "Absolutely! After the AI generates the caption, you'll have the option to either approve it immediately or edit it to match your brand voice. You can modify any part of the caption before proceeding to video generation."
    },
    {
      question: "What happens during the approve/edit loop?",
      answer: "Once you receive the AI-generated caption, you can: 1) Approve it and proceed to video generation, 2) Edit the caption and then approve, or 3) Request a new caption. This ensures you have complete control over the narrative of your video."
    },
    {
      question: "How long does video generation take?",
      answer: "After you approve the caption, Veo-3 generates your cinematic video in 30-60 seconds. The exact time depends on the complexity of the scene and current server load."
    },
    {
      question: "What video format do I receive?",
      answer: "You'll receive a high-quality MP4 video file optimized for social media platforms, websites, and advertising. The video is typically 5-10 seconds long with smooth animations and professional effects."
    },
    {
      question: "Can I regenerate if I'm not satisfied?",
      answer: "Yes! If you're not happy with the result, you can upload the same image again with a different caption or request modifications. Each generation counts toward your plan's video quota."
    }
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold">
              How It Works
            </h1>
            <p className="text-xl text-muted-foreground">
              Transform your product photos into cinematic videos in 4 simple steps
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute left-[60px] top-[120px] w-0.5 h-[calc(100%+3rem)] bg-gradient-to-b from-primary to-secondary" />
                )}
                
                <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300">
                  <CardContent className="p-8 md:p-12">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      {/* Icon & Number */}
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center">
                            <step.icon className="w-12 h-12 text-white" />
                          </div>
                          <div className="absolute -top-2 -right-2 w-10 h-10 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">{step.number}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 space-y-4">
                        <h3 className="text-3xl font-bold">{step.title}</h3>
                        <p className="text-lg text-muted-foreground">{step.description}</p>
                        <p className="text-sm text-muted-foreground border-l-2 border-primary pl-4">
                          {step.details}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                Powered by Advanced AI
              </h2>
              <p className="text-xl text-muted-foreground">
                We combine three cutting-edge technologies to deliver exceptional results
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-primary/50 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">GPT-4o</h3>
                  <p className="text-muted-foreground">
                    Advanced language model that understands visual context and generates compelling narratives
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30">
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-secondary to-secondary/50 rounded-xl flex items-center justify-center">
                    <Edit3 className="w-8 h-8 text-background" />
                  </div>
                  <h3 className="text-2xl font-bold">NanoBanana</h3>
                  <p className="text-muted-foreground">
                    Intelligent image enhancement that optimizes composition and visual appeal
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 border-primary/30">
                <CardContent className="p-8 space-y-4 text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Video className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">Veo-3</h3>
                  <p className="text-muted-foreground">
                    State-of-the-art video synthesis that creates smooth, cinematic animations
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-4xl md:text-5xl font-bold">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about the workflow
              </p>
            </div>
            
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="text-lg font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground">
              Try it yourself and see the magic happen in real-time
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-lg px-8 py-6"
              asChild
            >
              <a href="https://t.me/ThePiyushLabsBot" target="_blank" rel="noopener noreferrer">
                Open Telegram Bot
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
