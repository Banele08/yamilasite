import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ServicesSection } from '@/components/ServicesSection';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Services = () => {
  const processSteps = [
    {
      number: "01",
      title: "Discovery & Analysis",
      description: "We begin by understanding your business needs, current infrastructure, and strategic objectives."
    },
    {
      number: "02",
      title: "Solution Design",
      description: "Our experts design customized solutions tailored to your specific requirements and budget."
    },
    {
      number: "03",
      title: "Implementation",
      description: "We execute the solution with minimal disruption to your operations and provide comprehensive testing."
    },
    {
      number: "04",
      title: "Support & Maintenance",
      description: "Ongoing support and optimization to ensure your technology continues to deliver value."
    }
  ];

  const industries = [
    {
      name: "Financial Services",
      description: "Secure, scalable solutions for banks, insurance, and fintech companies.",
      features: ["Core Banking Systems", "Digital Payment Solutions", "Risk Management", "Regulatory Compliance"]
    },
    {
      name: "Healthcare",
      description: "Digital health solutions that improve patient care and operational efficiency.",
      features: ["Electronic Health Records", "Telemedicine Platforms", "Medical Imaging", "Health Analytics"]
    },
    {
      name: "Education",
      description: "Educational technology solutions for institutions and e-learning platforms.",
      features: ["Learning Management Systems", "Virtual Classrooms", "Student Information Systems", "Educational Apps"]
    },
    {
      name: "Government",
      description: "Digital transformation solutions for public sector organizations.",
      features: ["E-Government Platforms", "Citizen Services", "Document Management", "Public Safety Systems"]
    },
    {
      name: "Manufacturing",
      description: "Industry 4.0 solutions for smart manufacturing and supply chain optimization.",
      features: ["IoT Integration", "Predictive Maintenance", "Supply Chain Management", "Quality Control Systems"]
    },
    {
      name: "Retail & E-commerce",
      description: "Digital commerce solutions and customer experience platforms.",
      features: ["E-commerce Platforms", "Inventory Management", "Customer Analytics", "Omnichannel Solutions"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/90 to-purple-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Comprehensive IT Solutions
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed mb-8">
                From infrastructure to AI integration, we deliver end-to-end technology solutions 
                that drive business transformation and growth.
              </p>
              <Button 
                size="lg" 
                variant="secondary"
                className="px-8 py-3 text-lg font-semibold"
              >
                Get Started Today
              </Button>
            </div>
          </div>
        </section>

        <ServicesSection />

        {/* Our Process */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Our Process</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We follow a proven methodology to ensure successful project delivery and client satisfaction
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <Card key={index} className="relative hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                      {step.number}
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center">{step.description}</p>
                  </CardContent>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="w-8 h-8 text-primary/30" />
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's discuss how our comprehensive IT solutions can drive growth and innovation 
                in your organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="px-8 py-3 text-lg"
                >
                  Schedule Consultation
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="px-8 py-3 text-lg"
                >
                  View Case Studies
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Services;
