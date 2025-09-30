import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Code, 
  Server, 
  Shield, 
  Bot, 
  TrendingUp, 
  Cpu,
  ArrowRight 
} from "lucide-react";
import cybersecurityImg from "@/assets/cybersecurity.jpg";
import aiIntegrationImg from "@/assets/ai-integration.jpg";

const services = [
  {
    title: "IT Strategy and Consulting",
    description: "Comprehensive infrastructure design, implementation, and management services to ensure your technology foundation is robust and scalable.",
    icon: Server,
    features: ["Cloud Migration", "Network Design", "Server Management", "Data Center Solutions"],
    image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg"
  },
  {
    title: "Cybersecurity and Risk Management",
    description: "Advanced security solutions to protect your business from evolving cyber threats with proactive monitoring and incident response.",
    icon: Shield,
    features: ["Threat Detection", "Security Audits", "Compliance Management", "24/7 Monitoring"],
    image: cybersecurityImg
  },
  {
    title: "Digital Transformation and AI Adoption",
    description: "Strategic guidance to modernize your business operations and embrace digital technologies with AI integration for competitive advantage.",
    icon: TrendingUp,
    features: ["Strategy Development", "AI Integration", "Process Automation", "Technology Roadmap", "Change Management"],
    image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
  },
  {
    title: "Managed IT Infrastructure Support and Services",
    description: "Comprehensive infrastructure design, implementation, and management services to ensure your technology foundation is robust and scalable.",
    icon: Server,
    features: ["Cloud Migration", "Network Design", "Server Management", "Data Center Solutions"],
    image: "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg"
  }
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-tech-gray max-w-3xl mx-auto">
            Comprehensive IT solutions designed to accelerate your business growth and digital transformation journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card key={service.title} className="group hover:shadow-lg transition-all duration-300 border-0 tech-shadow bg-gradient-to-br from-card to-muted/20">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-tech-gray leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button variant="techOutline" className="w-full group">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};