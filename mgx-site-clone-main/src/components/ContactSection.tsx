import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-lg text-tech-gray max-w-3xl mx-auto">
            Ready to transform your business? Let's discuss your IT needs and create a customized solution that drives growth and innovation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Let's Start a Conversation</h3>
              <p className="text-tech-gray mb-8">
                Our team of experts is ready to help you navigate your digital transformation journey. Reach out to us through any of the channels below.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="border-0 tech-shadow bg-gradient-to-r from-card to-muted/20">
                <CardHeader className="flex flex-row items-center space-y-0 space-x-4 pb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Email Us</CardTitle>
                    <CardDescription>We respond within 24 hours</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-semibold text-primary">info@yamilatech.co.za</p>
                </CardContent>
              </Card>

              <Card className="border-0 tech-shadow bg-gradient-to-r from-card to-muted/20">
                <CardHeader className="flex flex-row items-center space-y-0 space-x-4 pb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Call Us</CardTitle>
                    <CardDescription>Mon-Fri 9AM-6PM SAST</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-semibold text-primary">+27 (11) 123-4567</p>
                </CardContent>
              </Card>

              <Card className="border-0 tech-shadow bg-gradient-to-r from-card to-muted/20">
                <CardHeader className="flex flex-row items-center space-y-0 space-x-4 pb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Visit Us</CardTitle>
                    <CardDescription>Schedule an appointment</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="font-semibold text-primary">25 Wexford Avenue
                    Westcliff</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="border-0 tech-shadow bg-gradient-to-br from-card to-muted/20">
            <CardHeader>
              <CardTitle className="text-xl">Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Full Name *</Label>
                  <Input id="firstName" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="Your Company" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your project or requirements..." 
                  className="min-h-[120px]"
                  required 
                />
              </div>

              <Button variant="hero" className="w-full" size="lg">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};