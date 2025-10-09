"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Rocket, 
  Code, 
  HelpCircle,
  Send,
  Image,
  MessageSquare,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function DocsPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge className="bg-primary/20 text-primary border-primary/30">
              <BookOpen className="w-3 h-3 mr-1" />
              Documentation
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold">
              Get Started in Minutes
            </h1>
            <p className="text-xl text-muted-foreground">
              Everything you need to know to create stunning cinematic videos
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Quick Start Guide</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Follow these simple steps to create your first cinematic video
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Open Telegram",
                  description: "Search for @ThePiyushLabsBot or click the link below",
                  code: "https://t.me/ThePiyushLabsBot",
                  icon: Send
                },
                {
                  step: "2",
                  title: "Start the Bot",
                  description: "Send /start to begin and follow the welcome message",
                  code: "/start",
                  icon: MessageSquare
                },
                {
                  step: "3",
                  title: "Upload Your Photo",
                  description: "Send any product photo (JPG, PNG, or HEIC format)",
                  code: "Simply drag and drop or select from gallery",
                  icon: Image
                },
                {
                  step: "4",
                  title: "Review & Approve",
                  description: "The bot will generate a caption. Review, edit if needed, and approve",
                  code: "Use inline buttons to approve or edit",
                  icon: CheckCircle
                }
              ].map((item, index) => (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                            <item.icon className="w-8 h-8 text-primary" />
                          </div>
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-white">{item.step}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <h3 className="text-xl font-bold">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                        <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm border border-border">
                          {item.code}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bot Commands */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Bot Commands</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Available commands to control the bot
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  command: "/start",
                  description: "Initialize the bot and see welcome message"
                },
                {
                  command: "/help",
                  description: "Get help and see all available commands"
                },
                {
                  command: "/new",
                  description: "Start a new video creation session"
                },
                {
                  command: "/status",
                  description: "Check your current plan and usage"
                },
                {
                  command: "/history",
                  description: "View your previously created videos"
                },
                {
                  command: "/settings",
                  description: "Adjust your preferences and settings"
                }
              ].map((item, index) => (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-6 space-y-2">
                    <code className="text-lg font-bold text-primary">{item.command}</code>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Best Practices</h2>
              <p className="text-lg text-muted-foreground">
                Tips for getting the best results from your product photos
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold">Do's</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>Use high-resolution images (at least 1080p)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>Ensure good lighting and clear product visibility</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>Use clean backgrounds or minimal distractions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>Center your product in the frame</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      <span>Edit captions to match your brand voice</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-destructive/10 to-destructive/5 border-destructive/30">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-6 h-6 text-destructive" />
                    <h3 className="text-xl font-bold">Don'ts</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">✗</span>
                      <span>Avoid blurry or low-quality images</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">✗</span>
                      <span>Don't use images with heavy filters already applied</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">✗</span>
                      <span>Avoid cluttered backgrounds that distract from product</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">✗</span>
                      <span>Don't crop products too tightly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">✗</span>
                      <span>Avoid using copyrighted or stock images</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Troubleshooting</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Common issues and how to resolve them
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {[
                {
                  q: "The bot isn't responding to my messages",
                  a: "First, make sure you've started the bot with /start. If it still doesn't respond, try sending /help or restart the conversation. Check your internet connection and ensure Telegram is up to date."
                },
                {
                  q: "My image upload failed",
                  a: "Ensure your image is in a supported format (JPG, PNG, HEIC) and under 20MB. Try compressing the image or converting it to JPG format. If the issue persists, try uploading from a different device."
                },
                {
                  q: "The caption doesn't match my product",
                  a: "You can always edit the AI-generated caption before approving. Click the 'Edit' button and modify the text to better describe your product. The more specific you are, the better the final video will be."
                },
                {
                  q: "Video generation is taking too long",
                  a: "Video generation typically takes 30-60 seconds. During peak times, it may take slightly longer. If it's been more than 2 minutes, try sending /status to check the queue or contact support."
                },
                {
                  q: "The video quality is lower than expected",
                  a: "Video quality depends on your plan. Free users get 720p, Pro users get 1080p, and Enterprise users get 4K. Also ensure your source image is high quality - the output can't exceed the input quality."
                },
                {
                  q: "I've reached my video limit",
                  a: "You can upgrade your plan anytime by sending /upgrade in the bot. Alternatively, wait until your monthly limit resets. Check /status to see when your limit refreshes."
                }
              ].map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-6">
                    <span className="text-lg font-semibold">{item.q}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 border-primary/30">
              <CardContent className="p-8 md:p-12 text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Need More Help?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Can't find what you're looking for? Our support team is here to help you succeed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="mailto:thatsocialmediamarketer@gmail.com"
                    className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
                  >
                    Email Support
                  </a>
                  <a 
                    href="https://t.me/ThePiyushLabsBot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-card border border-border rounded-lg hover:bg-muted transition-colors font-medium"
                  >
                    Contact via Telegram
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
